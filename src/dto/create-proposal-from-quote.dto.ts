import { ProposalItemFromQuoteDto } from "./proposal-item-from-quote.dto.js";

export class CreateProposalFromQuoteDto {
  cnpj: string;
  companyName: string;
  email: string;
  phone: string;
  quoteId: number;
  paymentConditionId: number;
  items?: ProposalItemFromQuoteDto[];
}
