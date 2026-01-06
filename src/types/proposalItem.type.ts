export type ProposalItemParams = {
  id?: number;
  proposalId?: number;
  orderItemId: number;
  unitPrice: number;
  quantity: number;
  observation?: string;
  accepted?: boolean;
};
