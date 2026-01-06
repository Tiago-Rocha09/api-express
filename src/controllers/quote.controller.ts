import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { QuoteService } from "../services/quote.service.js";
import { CreateQuoteDto } from "../dto/create-quote.dto.js";

export class QuoteController {
  private quoteService: QuoteService;
  constructor(quoteService: QuoteService) {
    this.quoteService = quoteService;
  }

  async create(req: Request<{}, {}, CreateQuoteDto>, res: Response) {
    try {
      const response = await this.quoteService.create(req.body, req.user);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar pedido"] });
    }
  }

  async list(req: Request, res: Response) {
    try {
      const response = await this.quoteService.list();
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar cotações"] });
    }
  }

  async findForNew(req: Request, res: Response) {
    try {
      const response = await this.quoteService.findForNew(
        req.projectPermissions || []
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res
        .status(500)
        .json({ message: ["Erro ao buscar itens para a cotação"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { quoteId } = req.params;

      if (!quoteId) {
        throw new GeneralError("A cotação não existe ou foi deletada");
      }
      const response = await this.quoteService.findById(
        Number(quoteId),
        req.projectPermissions || []
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar a cotação"] });
    }
  }

  async update(
    req: Request<{ quoteId: number }, {}, CreateQuoteDto>,
    res: Response
  ) {
    try {
      const { quoteId } = req.params;

      if (!quoteId) {
        throw new GeneralError("A cotação não existe ou foi deletada");
      }
      const response = await this.quoteService.update(
        quoteId,
        req.body,
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar cotação"] });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { quoteId } = req.params;

      if (!quoteId) {
        throw new GeneralError("A cotação não existe ou foi deletada");
      }
      const response = await this.quoteService.delete(
        Number(quoteId),
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao excluir a cotação"] });
    }
  }

  async findByIdForSupplier(req: Request, res: Response) {
    try {
      const { quoteId } = req.params;

      if (!quoteId) {
        throw new GeneralError("A cotação não existe ou foi deletada");
      }
      const response = await this.quoteService.findByIdForSupplier(
        Number(quoteId)
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar a contação"] });
    }
  }
}
