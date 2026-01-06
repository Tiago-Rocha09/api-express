import { ProposalItemDto } from "./proposal-item.dto.js";

export class CreateProposalDto {
  cnpj: string;
  companyName: string;
  email: string;
  phone: string;
  orderId: number;
  quoteId?: number;
  paymentConditionId: number;
  items?: ProposalItemDto[];
}
