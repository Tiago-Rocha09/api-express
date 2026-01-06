import { ProposalResponseDto } from "../../dto/proposal-response.dto.js";
import { CreateProposalDto } from "../../dto/create-proposal.dto.js";
import { Proposal } from "../../entities/proposal.entity.js";
import { SelectOptionDto } from "../../dto/select-option.dto.js";

export abstract class ProposalRepository {
  abstract create(
    data: CreateProposalDto,
    files: Express.Multer.File[]
  ): Promise<Proposal["id"]>;
  abstract listByOrderId(orderId: number): Promise<ProposalResponseDto[]>;
  abstract acceptProposal(
    proposalItemId: number,
    userId: number
  ): Promise<void>;
  abstract selectPaymentConditions(): Promise<SelectOptionDto[]>;
}
