import { Knex } from "knex";
import { QuoteItemRepository } from "./quoteIem.repository.js";
import { OrderItemDto } from "../../dto/order-item.dto.js";
import { OrderItem } from "../../entities/orderItem.entity.js";
import { QuoteItem } from "../../entities/quoteItem.entity.js";
import { QuoteItemDto } from "../../dto/quote-item.dto.js";

export class QuoteItemRepositoryKnex implements QuoteItemRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    orderItemId: number,
    quoteId: number,
    connection: Knex.Transaction
  ): Promise<QuoteItem> {
    try {
      const quoteItem = new QuoteItem({ orderItemId, quoteId });

      const result = await connection("itens_cotacao").insert(
        quoteItem.toUpsertQuery()
      );

      quoteItem.id = result[0];

      return quoteItem;
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async update(
    data: OrderItemDto,
    orderItemId: number,
    connection: Knex.Transaction
  ): Promise<void> {
    try {
      const orderItem = new OrderItem({ ...data });

      await connection("itens_pedido")
        .where({ id: orderItemId })
        .update(orderItem.toUpsertQuery());
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async bulkDelete(
    orderItemIds: number[],
    quoteId: number,
    connection: Knex.Transaction,
    userId: number
  ): Promise<void> {
    try {
      await connection("itens_cotacao")
        .whereIn("id_item_pedido", orderItemIds)
        .where("id_cotacao", quoteId)
        .update({
          deletado_em: new Date(),
          deletado_por: userId,
        });
    } catch (error) {
      throw error;
    }
  }

  async listByOrderIds(orderIds: number[]): Promise<OrderItemDto[]> {
    try {
      const orderItems = await this.connection("itens_pedido")
        .select({
          id: "id",
          orderId: "id_pedido",
          description: "descricao",
          unitPrice: "preco_unitario",
          unit: "unidade",
          quantity: "quantidade",
          productId: "id_produto",
          observation: "observacao",
        })
        .whereIn("id_pedido", orderIds)
        .whereNull("deletado_em");

      return orderItems.map((item) => new OrderItem(item).toJson());
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByQuoteId(quoteId: number): Promise<QuoteItemDto[]> {
    try {
      const quoteItems = await this.connection("itens_cotacao")
        .select({
          id: "id",
          quoteId: "id_cotacao",
          orderItemId: "id_item_pedido",
        })
        .where("id_cotacao", quoteId)
        .whereNull("deletado_em");

      return quoteItems.map((item) => new QuoteItem(item).toJson());
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
