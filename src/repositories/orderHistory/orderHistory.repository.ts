import { CreateOrderHistoryDto } from "../../dto/create-order-history.dto.js";
import { OrderHistoryResponseDto } from "../../dto/order-history-response.dto.js";
import { Knex } from "knex";

export abstract class OrderHistoryRepository {
  abstract create(
    data: CreateOrderHistoryDto,
    trx: Knex.Transaction
  ): Promise<void>;
  abstract listByOrderId(orderId: number): Promise<OrderHistoryResponseDto[]>;
}
