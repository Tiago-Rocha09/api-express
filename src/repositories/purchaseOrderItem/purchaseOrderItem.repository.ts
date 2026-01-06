import { Knex } from "knex";
import { PurchaseOrderItemParams } from "../../types/purchaseOrderItem.type.js";
import { PurchaseOrderItemResponseDto } from "../../dto/purchase-order-item-response.dto.js";

export abstract class PurchaseOrderItemRepository {
  abstract create(
    data: PurchaseOrderItemParams,
    connection: Knex.Transaction
  ): Promise<PurchaseOrderItemResponseDto>;
  abstract listByOrderIds(orderIds: number[]): Promise<PurchaseOrderItemResponseDto[]>;
  abstract listByOrderId(purchaseOrderId: number): Promise<PurchaseOrderItemResponseDto[]>;
}
