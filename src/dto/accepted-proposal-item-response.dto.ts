export class AcceptedProposalItemResponseDto {
  id: number;
  orderId: number;
  proposalItemId: number;
  supplierId: number;
  proposalId: number;
  unitPrice: number;
  quantity: number;
  orderItemId: number;
  purchaseOrderId?: number;
  observation: string;
}
