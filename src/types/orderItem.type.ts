export type OrderItemParams = {
  id?: number;
  orderId?: number;
  productId?: number;
  unitPrice: number;
  quantity: number;
  unit: string;
  description: string;
  observation?: string;
};
