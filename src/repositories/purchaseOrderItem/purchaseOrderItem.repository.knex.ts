import { Knex } from "knex";
import { PurchaseOrderItemRepository } from "./purchaseOrderItem.repository.js";
import { PurchaseOrderItemParams } from "../../types/purchaseOrderItem.type.js";
import { PurchaseOrderItem } from "../../entities/purchaseOrderItem.entity.js";
import { PurchaseOrderItemResponseDto } from "../../dto/purchase-order-item-response.dto.js";

export class PurchaseOrderItemRepositoryKnex
  implements PurchaseOrderItemRepository
{
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    data: PurchaseOrderItemParams,
    connection: Knex.Transaction
  ): Promise<PurchaseOrderItemResponseDto> {
    try {
      const purchaseOrderItem = new PurchaseOrderItem(data);

      const result = await connection("itens_ordem_de_compra").insert(
        purchaseOrderItem.toInsertQuery()
      );
      purchaseOrderItem.id = result[0];
      return purchaseOrderItem.toJson();
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByOrderIds(
    purchaseOrderIds: number[]
  ): Promise<PurchaseOrderItemResponseDto[]> {
    try {
      const purchaseOrderItems = await this.connection("itens_ordem_de_compra")
        .join(
          "itens_pedido",
          "itens_pedido.id",
          "=",
          "itens_ordem_de_compra.id_item_pedido"
        )
        .select({
          id: "itens_ordem_de_compra.id",
          purchaseOrderId: "itens_ordem_de_compra.id_ordem_de_compra",
          orderItemId: "itens_ordem_de_compra.id_item_pedido",
          unitPrice: "itens_ordem_de_compra.preco_unitario",
          unit: "itens_pedido.unidade",
          quantity: "itens_ordem_de_compra.quantidade",
          observation: "itens_ordem_de_compra.observacao",
          description: "itens_pedido.descricao",
        })
        .whereIn("id_ordem_de_compra", purchaseOrderIds);

      return purchaseOrderItems.map((item) =>
        new PurchaseOrderItem(item).toResponseJson(item)
      );
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByOrderId(
    purchaseOrderId: number
  ): Promise<PurchaseOrderItemResponseDto[]> {
    try {
      const purchaseOrderItems = await this.connection("itens_ordem_de_compra")
        .join(
          "itens_pedido",
          "itens_pedido.id",
          "=",
          "itens_ordem_de_compra.id_item_pedido"
        )
        .select({
          id: "itens_ordem_de_compra.id",
          purchaseOrderId: "itens_ordem_de_compra.id_ordem_de_compra",
          orderItemId: "itens_ordem_de_compra.id_item_pedido",
          unitPrice: "itens_ordem_de_compra.preco_unitario",
          unit: "itens_pedido.unidade",
          quantity: "itens_ordem_de_compra.quantidade",
          observation: "itens_ordem_de_compra.observacao",
          description: "itens_pedido.descricao",
        })
        .where("itens_ordem_de_compra.id_ordem_de_compra", purchaseOrderId);

      return purchaseOrderItems.map((item) =>
        new PurchaseOrderItem(item).toResponseJson(item)
      );
    } catch (error) {
      console.log(error);

      throw error;
    }
  }
}
