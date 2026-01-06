export type OrderHistoryParams = {
  id?: number;
  orderId: number;
  userId?: number;
  proposalId?: number;
  statusId?: number;
  purchaseOrderId?: number;
  type: string;
  description: string;
  observation?: string;
  createdAt?: string;
};
