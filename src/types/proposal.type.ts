import { ProposalItemParams } from "./proposalItem.type.js";

export type ProposalParams = {
  id?: number;
  supplierId: number;
  orderId: number;
  quoteId?: number;
  paymentConditionId: number;
  createdAt?: string;
  items?: ProposalItemParams[];
};
