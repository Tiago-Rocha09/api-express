import { PurchaseOrderItemResponseDto } from "dto/purchase-order-item-response.dto.js";

export type PurchaseOrderParams = {
  id?: number;
  orderId: number;
  supplierId: number;
  totalPrice?: number;
  createdBy: number;
  createdAt?: string;
  items?: PurchaseOrderItemResponseDto[]
};
