import { Knex } from "knex";
import { PurchaseOrderRepository } from "./purchaseOrder.repository.js";
import { PurchaseOrderParams } from "../../types/purchaseOrder.type.js";
import { PurchaseOrder } from "../../entities/purchaseOrder.entity.js";
import { GeneralError } from "../../errors/general.error.js";
import { OrderHistoryRepository } from "../../repositories/orderHistory/orderHistory.repository.js";
import { ProposalItemRepository } from "../../repositories/proposalItem/proposalItem.repository.js";
import { groupedBy } from "../../util/functions.js";
import { AcceptedProposalItemResponseDto } from "../../dto/accepted-proposal-item-response.dto.js";
import { PurchaseOrderItemRepository } from "../../repositories/purchaseOrderItem/purchaseOrderItem.repository.js";
import { OrderRepository } from "../../repositories/order/order.repository.js";
import { OrderHistory } from "../../entities/orderHistory.entity.js";
import { OrderResponseDto } from "../../dto/order-response.dto.js";
import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { PurchaseOrderResponseDto } from "../../dto/purchase-order-response.dto.js";

export class PurchaseOrderRepositoryKnex implements PurchaseOrderRepository {
  private connection: Knex;
  private orderHistoryRepository: OrderHistoryRepository;
  private proposalItemRepository: ProposalItemRepository;
  private purchaseOrderItemRepository: PurchaseOrderItemRepository;
  private orderRepository: OrderRepository;

  constructor(
    connection: Knex,
    orderHistoryRepository: OrderHistoryRepository,
    proposalItemRepository: ProposalItemRepository,
    purchaseOrderItemRepository: PurchaseOrderItemRepository,
    orderRepository: OrderRepository
  ) {
    this.connection = connection;
    this.orderHistoryRepository = orderHistoryRepository;
    this.proposalItemRepository = proposalItemRepository;
    this.purchaseOrderItemRepository = purchaseOrderItemRepository;
    this.orderRepository = orderRepository;
  }

  async create(orderId: number, userId: number): Promise<OrderResponseDto> {
    const trx = await this.connection.transaction();
    try {
      const acceptedProposalItems =
        await this.proposalItemRepository.listAcceptedByOrderId(orderId);
      if (!acceptedProposalItems.length) {
        throw new GeneralError("Nenhuma item aceito para esse pedido");
      }

      const itemsGroupedBySupplier = groupedBy(
        acceptedProposalItems,
        "supplierId"
      );
      for (const supplierId in itemsGroupedBySupplier) {
        const itemsSupplier: AcceptedProposalItemResponseDto[] =
          itemsGroupedBySupplier[supplierId];

        const purchaseOrderData: PurchaseOrderParams = {
          orderId,
          supplierId: Number(supplierId),
          createdBy: userId,
          items: itemsSupplier,
        };

        const purchaseOrder = new PurchaseOrder(purchaseOrderData);
        purchaseOrder.totalPrice = purchaseOrder.getotalPrice();

        const result = await trx("ordens_de_compra").insert(
          purchaseOrder.toInsertQuery()
        );
        purchaseOrder.id = result[0];

        for (const item of itemsSupplier) {
          item.purchaseOrderId = purchaseOrder.id;
          await this.purchaseOrderItemRepository.create(item, trx);
        }

        await this.orderHistoryRepository.create(
          {
            description: "Ordem de compra criada",
            type: OrderHistory.HistoryTypes.PURCHASE_ORDER_CREATED,
            orderId,
            userId,
            purchaseOrderId: purchaseOrder.id,
          },
          trx
        );
      }

      const orderOpdated = await this.orderRepository.findById(orderId);
      await trx.commit();
      return orderOpdated;
    } catch (error) {
      await trx.rollback();
      console.log(error);

      throw error;
    }
  }

  async findById(purchaseOrderId: number): Promise<PurchaseOrderResponseDto> {
    try {
      const result = await this.connection("ordens_de_compra")
        .join(
          "fornecedores",
          "fornecedores.id",
          "=",
          "ordens_de_compra.id_fornecedor"
        )
        .select({
          id: "ordens_de_compra.id",
          orderId: "ordens_de_compra.id_pedido",
          totalPrice: "ordens_de_compra.valor_total",
          createdAt: "ordens_de_compra.criado_em",
          createdBy: "ordens_de_compra.criado_por",
          supplierName: "fornecedores.razao_social",
          supplierCnpj: "fornecedores.cnpj",
          supplierId: "fornecedores.id",
        })
        .where({ "ordens_de_compra.id": purchaseOrderId })
        .first();

      return new PurchaseOrder(result).toResponseJson(result);
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<PurchaseOrderResponseDto>> {
    try {
      const { page = 1, perPage = 10, searchTerm } = query || {};
      const offset = (page - 1) * perPage;

      let baseQuery = this.connection("ordens_de_compra").join(
        "fornecedores",
        "fornecedores.id",
        "=",
        "ordens_de_compra.id_fornecedor"
      );

      if (searchTerm) {
        baseQuery = baseQuery
          .whereRaw("fornecedores.razao_social LIKE ?", [`%${searchTerm}%`])
          .orWhereRaw("fornecedores.cnpj LIKE ?", [`%${searchTerm}%`])
          .orWhereRaw("fornecedores.email LIKE ?", [`%${searchTerm}%`]);
      }

      // Query to get total count
      const totalItemsResult = await baseQuery
        .clone()
        .count({ count: "*" })
        .first();
      const totalItems = totalItemsResult?.count || 0;

      // Calculate last page
      const lastPage = Math.ceil(totalItems / perPage);
      // Query to get paginated results
      const result = await baseQuery
        .select({
          id: "ordens_de_compra.id",
          orderId: "ordens_de_compra.id_pedido",
          totalPrice: "ordens_de_compra.valor_total",
          createdAt: "ordens_de_compra.criado_em",
          createdBy: "ordens_de_compra.criado_por",
          supplierName: "fornecedores.razao_social",
          supplierCnpj: "fornecedores.cnpj",
          supplierId: "fornecedores.id",
        })
        .orderBy("id", "desc")
        .limit(perPage)
        .offset(offset);

      const items = result.map((item) =>
        new PurchaseOrder(item).toResponseJson(item)
      );

      return {
        items,
        totalItems,
        lastPage,
      };
    } catch (error) {
      console.log(error);

      return null;
    }
  }
}
