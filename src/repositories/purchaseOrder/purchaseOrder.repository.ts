import { OrderResponseDto } from "../../dto/order-response.dto.js";
import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { PurchaseOrderResponseDto } from "../../dto/purchase-order-response.dto.js";

export abstract class PurchaseOrderRepository {
  abstract create(orderId: number, userId: number): Promise<OrderResponseDto>;
  abstract findById(purchaseOrderId: number): Promise<PurchaseOrderResponseDto>;
  abstract list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<PurchaseOrderResponseDto>>;
}
