export class ProposalItemResponseDto {
  id: number;
  proposalId: number;
  orderItemId: number;
  unitPrice: number;
  quantity: number;
  observation: string;
  accepted: boolean;
  acceptedBy?: number;
  acceptedByName?: string;
}
