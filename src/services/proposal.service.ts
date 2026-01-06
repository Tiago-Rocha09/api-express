import { UserRequest } from "../types/userRequest.type.js";
import { GeneralError } from "../errors/general.error.js";
import { ProposalRepository } from "../repositories/proposal/proposal.repository.js";
import { CreateProposalDto } from "../dto/create-proposal.dto.js";
import { ProposalItemRepository } from "../repositories/proposalItem/proposalItem.repository.js";
import { CreateProposalFromQuoteDto } from "../dto/create-proposal-from-quote.dto.js";
import { groupedBy } from "../util/functions.js";

export class ProposalService {
  private proposalRepository: ProposalRepository;
  private proposalItemRepository: ProposalItemRepository;

  constructor(
    proposalRepository: ProposalRepository,
    proposalItemRepository: ProposalItemRepository
  ) {
    this.proposalRepository = proposalRepository;
    this.proposalItemRepository = proposalItemRepository;
  }

  async create(body: CreateProposalDto, files: Express.Multer.File[]) {
    const proposalId = await this.proposalRepository.create(body, files);
    if (!proposalId) {
      throw new GeneralError("Não foi possível salvar a proposta");
    }

    return {
      message: "Cadastro realizado com sucesso",
      proposal: proposalId,
    };
  }

  async createFromQuote(
    body: CreateProposalFromQuoteDto,
    files: Express.Multer.File[]
  ) {
    console.log({ body });
    console.log({ items: body.items });

    const proposalGroupedByOrderId = groupedBy(body.items, "orderId");
    // return proposalGroupedByOrderId;

    for (const key in proposalGroupedByOrderId) {
      if (Object.prototype.hasOwnProperty.call(proposalGroupedByOrderId, key)) {
        const element = proposalGroupedByOrderId[key];
        const proposalId = await this.proposalRepository.create(
          {
            ...body,
            items: element,
            orderId: Number(key),
          },
          files
        );
        if (!proposalId) {
          throw new GeneralError("Não foi possível salvar a proposta");
        }
      }
    }

    return {
      message: "Cadastro realizado com sucesso",
    };
  }

  async acceptProposalItem(proposalItemId: number, user: UserRequest) {
    const proposalItemUpdated =
      await this.proposalItemRepository.acceptProposalItem(
        proposalItemId,
        user.id
      );
    return {
      message: "Item do pedido atualizado!",
      proposalItem: proposalItemUpdated,
    };
  }

  async acceptProposal(proposalId: number, user: UserRequest) {
    await this.proposalRepository.acceptProposal(proposalId, user.id);
    return {
      message: "Proposta aceita!",
    };
  }

  async selectPaymentConditions() {
    const roles = await this.proposalRepository.selectPaymentConditions();
    return roles;
  }
}
