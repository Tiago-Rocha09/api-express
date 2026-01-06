import { Knex } from "knex";
import { ProposalRepository } from "./proposal.repository.js";
import { OrderHistory } from "../../entities/orderHistory.entity.js";
import { CreateProposalDto } from "../../dto/create-proposal.dto.js";
import { Proposal } from "../../entities/proposal.entity.js";
import { ProposalItemRepository } from "../proposalItem/proposalItem.repository.js";
import { OrderHistoryRepository } from "../orderHistory/orderHistory.repository.js";
import { SupplierRepository } from "../supplier/supplier.repository.js";
import { OrderRepository } from "../order/order.repository.js";
import { GeneralError } from "../../errors/general.error.js";
import { ProposalResponseDto } from "../../dto/proposal-response.dto.js";
import { FileUploadGateway } from "../../gateway/fileUpload/fileUpload.gateway.js";
import { FileUploadRepository } from "../../repositories/fileUpload/fileUpload.repository.js";
import { FileUpload } from "../../entities/fileUpload.entity.js";
import { SelectOptionDto } from "../../dto/select-option.dto.js";
import { PaymentCondition } from "../../entities/paymentCondition.entity.js";

export class ProposalRepositoryKnex implements ProposalRepository {
  private connection: Knex;
  private proposalItemRepository: ProposalItemRepository;
  private orderHistoryRepository: OrderHistoryRepository;
  private supplierRepository: SupplierRepository;
  private orderRepository: OrderRepository;
  private fileUploadGateway: FileUploadGateway;
  private fileUploadRepository: FileUploadRepository;

  constructor(
    connection: Knex,
    proposalItemRepository: ProposalItemRepository,
    orderHistoryRepository: OrderHistoryRepository,
    supplierRepository: SupplierRepository,
    orderRepository: OrderRepository,
    fileUploadGateway: FileUploadGateway,
    fileUploadRepository: FileUploadRepository
  ) {
    this.connection = connection;
    this.proposalItemRepository = proposalItemRepository;
    this.orderHistoryRepository = orderHistoryRepository;
    this.supplierRepository = supplierRepository;
    this.orderRepository = orderRepository;
    this.fileUploadGateway = fileUploadGateway;
    this.fileUploadRepository = fileUploadRepository;
  }

  async create(
    data: CreateProposalDto,
    files: Express.Multer.File[]
  ): Promise<Proposal["id"]> {
    const trx = await this.connection.transaction();
    try {
      let supplierId: number;
      const supplier = await this.supplierRepository.findByCnpj(data.cnpj);
      if (supplier) {
        await this.supplierRepository.update(data.cnpj, data, trx);
        supplierId = supplier.id;
      } else {
        supplierId = (await this.supplierRepository.create(data, trx)).id;
      }
      const order = await this.orderRepository.findById(data.orderId);

      if (!order) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const proposal = new Proposal({
        supplierId,
        paymentConditionId: data.paymentConditionId,
        orderId: data.orderId,
        items: data.items,
        quoteId: data.quoteId,
      });

      const result = await trx("propostas").insert(proposal.toInsertQuery());
      proposal.id = result[0];

      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];
        await this.proposalItemRepository.create(item, proposal.id, trx);
      }

      if (files?.length) {
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const proposalFile = new FileUpload({
            name: file.originalname,
            relatedRegisterId: proposal.id,
            type: Proposal.TYPE_FILE_UPLOAD,
          });

          await this.fileUploadGateway.create(
            file,
            proposalFile.generateFileName()
          );
          await this.fileUploadRepository.create(proposalFile, trx);
        }
      }

      await this.orderHistoryRepository.create(
        {
          description: "Proposta criada",
          orderId: proposal.orderId,
          type: OrderHistory.HistoryTypes.PROPOSAL_CREATED,
          userId: null,
          proposalId: proposal.id,
        },
        trx
      );

      await trx.commit();
      return proposal.id;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }

  async listByOrderId(orderId: number): Promise<ProposalResponseDto[]> {
    try {
      const proposals = await this.connection("propostas")
        .join("fornecedores", "fornecedores.id", "=", "propostas.id_fornecedor")
        .leftJoin(
          "condicoes_de_pagamento",
          "condicoes_de_pagamento.id",
          "=",
          "propostas.id_condicao_pagamento"
        )
        .select({
          id: "propostas.id",
          orderId: "propostas.id_pedido",
          paymentConditionId: "propostas.id_condicao_pagamento",
          paymentConditionName: "condicoes_de_pagamento.nome",
          totalPrice: "propostas.valor_total",
          supplierId: "fornecedores.id",
          supplierName: "fornecedores.razao_social",
          createdAt: "propostas.criado_em",
        })
        .where("propostas.id_pedido", orderId)
        .whereNull("propostas.deletado_em")
        .orderBy("propostas.criado_em");

      const response: ProposalResponseDto[] = [];
      if (proposals.length) {
        for (let i = 0; i < proposals.length; i++) {
          const item = proposals[i];
          const proposal = new Proposal(item);
          proposal.supplierName = item.supplierName;
          const [items, files] = await Promise.all([
            this.proposalItemRepository.listByProposalId(item.id),
            this.fileUploadRepository.listByRelatedRegisterId(
              item.id,
              Proposal.TYPE_FILE_UPLOAD
            ),
          ]);

          proposal.items = items;
          proposal.files = files || [];

          response.push(proposal.toResponseJson(item));
        }
      }

      return response;
    } catch (error) {
      console.log(error);

      return [];
    }
  }

  async findById(proposalId: number): Promise<ProposalResponseDto> {
    try {
      const result = await this.connection("propostas")
        .join("fornecedores", "fornecedores.id", "=", "propostas.id_fornecedor")
        .leftJoin(
          "condicoes_de_pagamento",
          "condicoes_de_pagamento.id",
          "=",
          "propostas.id_condicao_pagamento"
        )
        .select({
          id: "propostas.id",
          orderId: "propostas.id_pedido",
          totalPrice: "propostas.valor_total",
          supplierId: "fornecedores.id",
          supplierName: "fornecedores.razao_social",
          paymentConditionId: "propostas.id_condicao_pagamento",
          paymentConditionName: "condicoes_de_pagamento.nome",
          createdAt: "fornecedores.criado_em",
        })
        .where("propostas.id", proposalId)
        .whereNull("propostas.deletado_em")
        .first();

      const proposal = new Proposal(result);
      proposal.supplierName = result.supplierName;
      const [items, files] = await Promise.all([
        this.proposalItemRepository.listByProposalId(result.id),
        this.fileUploadRepository.listByRelatedRegisterId(
          result.id,
          Proposal.TYPE_FILE_UPLOAD
        ),
      ]);

      proposal.items = items;
      proposal.files = files || [];

      return proposal.toResponseJson(result);
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async acceptProposal(proposalId: number, userId: number): Promise<void> {
    const trx = await this.connection.transaction();
    try {
      const items = await this.proposalItemRepository.listByProposalId(
        proposalId
      );

      if (!items?.length) {
        throw new GeneralError("Nenhum item encontrado na proposta");
      }

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        await this.proposalItemRepository.acceptProposalItem(
          item.id,
          userId,
          trx
        );
      }

      await trx.commit();
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async selectPaymentConditions(): Promise<SelectOptionDto[]> {
    try {
      const results = await this.connection("condicoes_de_pagamento")
        .select({
          id: "id",
          name: "nome",
        })
        .orderBy("ordem")
        .where({ ativo: 1 });

      return results.map((item) => new PaymentCondition(item).toSelectJson());
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
