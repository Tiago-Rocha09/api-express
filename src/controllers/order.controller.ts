import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { OrderService } from "../services/order.service.js";
import { CreateOrderDto } from "../dto/create-order.dto.js";
import { UpdateOrderStatusDto } from "../dto/update-order-status.dto.js";
import { AddOrderCommentStatusDto } from "../dto/add-order-comment.dto.js";

export class OrderController {
  private orderService: OrderService;
  constructor(orderService: OrderService) {
    this.orderService = orderService;
  }

  async create(req: Request<{}, {}, CreateOrderDto>, res: Response) {
    try {
      const response = await this.orderService.create(req.body, req.user);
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
      const response = await this.orderService.list(req.projectPermissions || []);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar pedidos"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.orderService.findById(Number(orderId));
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar pedidos"] });
    }
  }

  async listProposalsByOrderId(req: Request, res: Response) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.orderService.listProposalsByOrderId(
        Number(orderId)
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar propostas"] });
    }
  }

  async update(
    req: Request<{ orderId: number }, {}, CreateOrderDto>,
    res: Response
  ) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.orderService.update(
        orderId,
        req.body,
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar pedido"] });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.orderService.delete(
        Number(orderId),
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao excluir o pedido"] });
    }
  }

  async findByIdForSupplier(req: Request, res: Response) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.orderService.findByIdForSupplier(
        Number(orderId)
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar o pedido"] });
    }
  }

  async selectStatus(req: Request, res: Response) {
    try {
      const response = await this.orderService.selectStatus();
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar status"] });
    }
  }

  async selectPriority(req: Request, res: Response) {
    try {
      const response = await this.orderService.selectPriority();
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar prioridades"] });
    }
  }

  async updateStatus(
    req: Request<{ orderId: number }, {}, UpdateOrderStatusDto>,
    res: Response
  ) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }

      const response = await this.orderService.updateStatus(
        orderId,
        req.body,
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao atualizar status do pedido"] });
    }
  }

  async addComment(
    req: Request<{ orderId: number }, {}, AddOrderCommentStatusDto>,
    res: Response
  ) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }

      const response = await this.orderService.addComment(
        orderId,
        req.body,
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res
        .status(500)
        .json({ message: ["Erro ao adicionar comentário no pedido"] });
    }
  }
}
