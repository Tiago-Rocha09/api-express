import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { ProposalService } from "../services/proposal.service.js";
import { CreateProposalDto } from "../dto/create-proposal.dto.js";
import { CreateProposalFromQuoteDto } from "../dto/create-proposal-from-quote.dto.js";

export class ProposalController {
  private proposalService: ProposalService;
  constructor(proposalService: ProposalService) {
    this.proposalService = proposalService;
  }

  async create(
    body: CreateProposalDto,
    res: Response,
    files?: Express.Multer.File[]
  ) {
    try {
      const response = await this.proposalService.create(body, files);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar proposta"] });
    }
  }

  async createFromQuote(
    body: CreateProposalFromQuoteDto,
    res: Response,
    files?: Express.Multer.File[]
  ) {
    try {
      const response = await this.proposalService.createFromQuote(body, files);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar proposta"] });
    }
  }

  async acceptProposalItem(
    req: Request<{ proposalItemId: string }>,
    res: Response
  ) {
    try {
      const { proposalItemId } = req.params;
      if (!proposalItemId) {
        throw new GeneralError("O item da proposta não existe ou foi deletado");
      }
      const response = await this.proposalService.acceptProposalItem(
        Number(proposalItemId),
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao aceitar item da proposta"] });
    }
  }

  async acceptProposal(req: Request<{ proposalId: string }>, res: Response) {
    try {
      const { proposalId } = req.params;
      if (!proposalId) {
        throw new GeneralError("A proposta não existe ou foi deletada");
      }
      const response = await this.proposalService.acceptProposal(
        Number(proposalId),
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao aceitar proposta"] });
    }
  }

  async selectPaymentConditions(req: Request, res: Response) {
    try {
      const response = await this.proposalService.selectPaymentConditions();
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res
        .status(500)
        .json({ message: ["Erro ao listar condições de pagamento"] });
    }
  }
}
