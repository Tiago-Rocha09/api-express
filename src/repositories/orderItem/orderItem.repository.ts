import { OrderItemDto } from "../../dto/order-item.dto.js";
import { OrderItem } from "../../entities/orderItem.entity.js";
import { Knex } from "knex";

export abstract class OrderItemRepository {
  abstract create(
    data: OrderItemDto,
    orderId: number,
    connection: Knex.Transaction
  ): Promise<OrderItem>;

  abstract updateOrderItems(
    data: OrderItemDto,
    orderId: number,
    connection: Knex.Transaction
  ): Promise<void>;

  abstract listByOrderIds(orderIds: number[]): Promise<OrderItemDto[]>;
  abstract listByOrderItemIds(orderItemIds: number[]): Promise<OrderItemDto[]>;
  abstract listByOrderId(orderId: number): Promise<OrderItemDto[]>;
  abstract bulkDelete(
    orderItemIds: number[],
    trx: Knex.Transaction,
    userId: number
  ): Promise<void>;
}
