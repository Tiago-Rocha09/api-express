import { Knex } from "knex";
import { ProposalItem } from "../../entities/proposalItem.entity.js";
import { ProposalItemParams } from "../../types/proposalItem.type.js";
import { ProposalItemResponseDto } from "../../dto/proposal-item-response.dto.js";
import { AcceptedProposalItemResponseDto } from "../../dto/accepted-proposal-item-response.dto.js";

export abstract class ProposalItemRepository {
  abstract create(
    data: ProposalItemParams,
    proposalId: number,
    connection: Knex.Transaction
  ): Promise<ProposalItem>;
  abstract listByProposalId(
    proposalId: number
  ): Promise<ProposalItemResponseDto[]>;
  abstract findById(proposalItemId: number): Promise<ProposalItemResponseDto>;
  abstract acceptProposalItem(
    proposalItemId: number,
    userId: number,
    connection?: Knex.Transaction
  ): Promise<ProposalItemResponseDto>;
  abstract listByOrderItemId(
    orderItemId: number
  ): Promise<ProposalItemResponseDto[]>;
  abstract listAcceptedByOrderId(
    orderId: number
  ): Promise<AcceptedProposalItemResponseDto[]>;
}
