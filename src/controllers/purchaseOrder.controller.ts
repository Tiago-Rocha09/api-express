import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { CreateOrderDto } from "../dto/create-order.dto.js";
import { PurchaseOrderService } from "../services/purchaseOrder.service.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { AttachFileDto } from "../dto/attach-file.dto.js";

export class PurchaseOrderController {
  private purchaseOrderService: PurchaseOrderService;
  constructor(purchaseOrderService: PurchaseOrderService) {
    this.purchaseOrderService = purchaseOrderService;
  }

  async create(
    req: Request<{ orderId: string }, {}, CreateOrderDto>,
    res: Response
  ) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new GeneralError("O pedido não existe ou foi deletado");
      }
      const response = await this.purchaseOrderService.create(
        Number(orderId),
        req.user
      );
      return res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar ordem de compra"] });
    }
  }

  async list(req: Request<{}, {}, {}, PaginatedListDto>, res: Response) {
    try {
      const query = req.query;
      const response = await this.purchaseOrderService.list(query);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar ordens de compra"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { purchaseOrderId } = req.params;

      if (!purchaseOrderId) {
        throw new GeneralError("A ordem de compra não existe ou foi deletada");
      }
      const response = await this.purchaseOrderService.findById(
        Number(purchaseOrderId)
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar a ordem de compra"] });
    }
  }

  async attachFile(
    body: AttachFileDto,
    req: Request,
    res: Response,
    files: Express.Multer.File[]
  ) {
    try {
      const { purchaseOrderId } = req.params;
      console.log({ body });
      console.log({ purchaseOrderId });

      if (!Array.isArray(files) || !files.length) {
        throw new GeneralError(
          "É obrigatório enviar no mínimo 1 arquivo para anexar"
        );
      }

      if (!purchaseOrderId) {
        throw new GeneralError("A ordem de compra não existe ou foi deletada");
      }

      const response = await this.purchaseOrderService.attachFile(
        Number(purchaseOrderId),
        body,
        files
      );
      return res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      return res
        .status(500)
        .json({ message: ["Erro ao anexar arquivo a ordem de compra"] });
    }
  }
}
