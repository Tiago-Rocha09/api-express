import { Knex } from "knex";
import { OrderItemRepository } from "./orderItem.repository.js";
import { OrderItemDto } from "../../dto/order-item.dto.js";
import { OrderItem } from "../../entities/orderItem.entity.js";

export class OrderItemRepositoryKnex implements OrderItemRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    data: OrderItemDto,
    orderId: number,
    connection: Knex.Transaction
  ): Promise<OrderItem> {
    try {
      const orderItem = new OrderItem({ ...data, orderId });

      const result = await connection("itens_pedido").insert(
        orderItem.toUpsertQuery()
      );

      orderItem.id = result[0];

      return orderItem;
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

  async updateOrderItems(
    data: OrderItemDto,
    orderId: number,
    connection: Knex.Transaction
  ): Promise<void> {
    try {
      if (data.id) {
        await this.update(data, data.id, connection);
      } else {
        await this.create(data, orderId, connection);
      }
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async bulkDelete(
    orderItemIds: number[],
    connection: Knex.Transaction,
    userId: number
  ): Promise<void> {
    try {
      await connection("itens_pedido").whereIn("id", orderItemIds).update({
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

  async listByOrderItemIds(orderItemIds: number[]): Promise<OrderItemDto[]> {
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
        .whereIn("id", orderItemIds)
        .whereNull("deletado_em");

      return orderItems.map((item) => new OrderItem(item).toJson());
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByOrderId(orderId: number): Promise<OrderItemDto[]> {
    try {
      const orderItems = await this.connection("itens_pedido")
        .select({
          id: "id",
          orderId: "id_pedido",
          description: "descricao",
          unitPrice: "preco_unitario",
          unit: "unidade",
          productId: "id_produto",
          quantity: "quantidade",
          observation: "observacao",
        })
        .where("id_pedido", orderId)
        .whereNull("deletado_em");

      return orderItems.map((item) => new OrderItem(item).toJson());
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
