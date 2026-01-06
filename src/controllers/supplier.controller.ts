import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { SupplierService } from "../services/supplier.service.js";

export class SupplierController {
  private supplierService: SupplierService;
  constructor(supplierService: SupplierService) {
    this.supplierService = supplierService;
  }

  async findByCnpj(req: Request<{}, {}, {}, { cnpj?: string }>, res: Response) {
    try {
      const { cnpj } = req.query;

      if (!cnpj) {
        throw new GeneralError("Não conseguimos identificar o CNPJ");
      }
      const response = await this.supplierService.findByCnpj(cnpj);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(error.status).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar o fornecedor"] });
    }
  }
}
