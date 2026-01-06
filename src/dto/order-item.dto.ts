export class OrderItemDto {
  id?: number;
  orderId?: number;
  productId?: number;
  unitPrice: number;
  quantity: number;
  unit: string;
  description: string;
  observation?: string;
}
