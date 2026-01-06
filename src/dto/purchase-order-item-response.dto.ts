export class PurchaseOrderItemResponseDto {
  id: number;
  purchaseOrderId?: number;
  orderItemId: number;
  unitPrice: number;
  quantity: number;
  observation: string;
}
