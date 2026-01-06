export class ProposalItemFromQuoteDto {
  id?: number;
  orderId: number;
  orderItemId: number;
  unitPrice: number;
  quantity: number;
  observation?: string;
}
