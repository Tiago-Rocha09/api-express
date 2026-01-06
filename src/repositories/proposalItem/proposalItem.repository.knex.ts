import { Knex } from "knex";
import { ProposalItemRepository } from "./proposalItem.repository.js";
import { ProposalItem } from "../../entities/proposalItem.entity.js";
import { ProposalItemParams } from "../../types/proposalItem.type.js";
import { ProposalItemResponseDto } from "../../dto/proposal-item-response.dto.js";
import { GeneralError } from "../../errors/general.error.js";
import { AcceptedProposalItemResponseDto } from "../../dto/accepted-proposal-item-response.dto.js";

export class ProposalItemRepositoryKnex implements ProposalItemRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    data: ProposalItemParams,
    proposalId: number,
    connection: Knex.Transaction
  ): Promise<ProposalItem> {
    try {
      const proposalItem = new ProposalItem({ ...data, proposalId });

      const result = await connection("itens_proposta").insert(
        proposalItem.toInsertQuery()
      );

      proposalItem.id = result[0];

      return proposalItem;
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByProposalId(
    proposalId: number
  ): Promise<ProposalItemResponseDto[]> {
    try {
      const proposalItems = await this.connection("itens_proposta")
        .leftJoin("usuarios", "usuarios.id", "=", "itens_proposta.aceito_por")
        .select({
          id: "itens_proposta.id",
          proposalId: "itens_proposta.id_proposta",
          orderItemId: "itens_proposta.id_item_pedido",
          unitPrice: "itens_proposta.preco_unitario",
          quantity: "itens_proposta.quantidade",
          observation: "itens_proposta.observacao",
          accepted: "item_proposta_aceito",
          acceptedBy: "usuarios.id",
          acceptedByName: "usuarios.nome",
        })
        .where("itens_proposta.id_proposta", proposalId)
        .whereNull("itens_proposta.deletado_em");

      return proposalItems.map((item) => {
        const proposalItem = new ProposalItem(item).toJson();
        proposalItem.acceptedBy = item.acceptedBy;
        proposalItem.acceptedByName = item.acceptedByName;
        return proposalItem;
      });
    } catch (error) {
      console.log(error);

      return [];
    }
  }

  async findById(proposalItemId: number): Promise<ProposalItemResponseDto> {
    try {
      const result = await this.connection("itens_proposta")
        .leftJoin("usuarios", "usuarios.id", "=", "itens_proposta.aceito_por")
        .select({
          id: "itens_proposta.id",
          proposalId: "itens_proposta.id_proposta",
          orderItemId: "itens_proposta.id_item_pedido",
          unitPrice: "itens_proposta.preco_unitario",
          quantity: "itens_proposta.quantidade",
          observation: "itens_proposta.observacao",
          accepted: "itens_proposta.item_proposta_aceito",
          acceptedBy: "usuarios.id",
          acceptedByName: "usuarios.nome",
        })
        .where("itens_proposta.id", proposalItemId)
        .whereNull("itens_proposta.deletado_em")
        .first();

      const proposalItem = new ProposalItem(result);
      proposalItem.acceptedBy = result.acceptedBy;
      proposalItem.acceptedByName = result.acceptedByName;
      return proposalItem.toJson();
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async listByOrderItemId(
    orderItemId: number
  ): Promise<ProposalItemResponseDto[]> {
    try {
      const results = await this.connection("itens_proposta")
        .leftJoin("usuarios", "usuarios.id", "=", "itens_proposta.aceito_por")
        .select({
          id: "itens_proposta.id",
          proposalId: "itens_proposta.id_proposta",
          orderItemId: "itens_proposta.id_item_pedido",
          unitPrice: "itens_proposta.preco_unitario",
          quantity: "itens_proposta.quantidade",
          observation: "itens_proposta.observacao",
          accepted: "itens_proposta.item_proposta_aceito",
          acceptedBy: "usuarios.id",
          acceptedByName: "usuarios.nome",
        })
        .where("itens_proposta.id_item_pedido", orderItemId)
        .whereNull("itens_proposta.deletado_em");

      const proposalItems = results.map((item) => {
        const proposalItem = new ProposalItem(item);
        proposalItem.acceptedBy = item.acceptedBy;
        proposalItem.acceptedByName = item.acceptedByName;
        return proposalItem.toJson();
      });
      return proposalItems;
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async acceptProposalItem(
    proposalItemId: number,
    userId: number,
    connection: Knex.Transaction
  ): Promise<ProposalItemResponseDto> {
    const trx = connection ? connection : await this.connection.transaction();
    try {
      const proposalItem = await this.findById(proposalItemId);

      if (!proposalItem) {
        throw new GeneralError("O item da proposta não existe ou foi deletado");
      }

      const otherProposalForSameItem = await this.listByOrderItemId(
        proposalItem.orderItemId
      );

      if (otherProposalForSameItem.length) {
        for (let i = 0; i < otherProposalForSameItem.length; i++) {
          const item = otherProposalForSameItem[i];
          if (item.accepted) {
            await trx("itens_proposta")
              .where("itens_proposta.id", item.id)
              .update({
                item_proposta_aceito: 0,
                aceito_em: null,
                aceito_por: null,
              });
          }
        }
      }
      const time = new Date();
      await trx("itens_proposta")
        .where("itens_proposta.id", proposalItemId)
        .update({
          item_proposta_aceito: 1,
          aceito_em: time,
          aceito_por: userId,
        });

      const proposalItemUpdated = new ProposalItem({
        ...proposalItem,
        accepted: true,
      }).toJson();
      if (connection) {
        return proposalItemUpdated;
      }
      await trx.commit();
      return proposalItemUpdated;
    } catch (error) {
      if (!connection) {
        await trx.rollback();
      }
      console.log(error);

      throw error;
    }
  }

  async listAcceptedByOrderId(
    orderId: number
  ): Promise<AcceptedProposalItemResponseDto[]> {
    try {
      const results = await this.connection("itens_proposta")
        .join("propostas", "propostas.id", "=", "itens_proposta.id_proposta")
        .join("pedidos", "pedidos.id", "=", "propostas.id_pedido")
        .select({
          orderId: "pedidos.id",
          proposalItemId: "itens_proposta.id",
          supplierId: "propostas.id_fornecedor",
          proposalId: "propostas.id",
          unitPrice: "itens_proposta.preco_unitario",
          quantity: "itens_proposta.quantidade",
          orderItemId: "itens_proposta.id_item_pedido",
          id: "itens_proposta.id",
          observation: "itens_proposta.observacao",
        })
        .where("propostas.id_pedido", orderId)
        .where("itens_proposta.item_proposta_aceito", 1)
        .whereNull("itens_proposta.deletado_em")
        .whereNull("propostas.deletado_em")
        .whereNull("pedidos.deletado_em");

      return results;
    } catch (error) {
      console.log(error);

      return null;
    }
  }
}
