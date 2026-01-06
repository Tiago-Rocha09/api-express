import { Request, Response } from "express";
import { GeneralError } from "../errors/general.error.js";
import { ProductService } from "../services/product.service.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { CreateProductDto } from "../dto/create-product.dto.js";

export class ProductController {
  private productService: ProductService;
  constructor(productService: ProductService) {
    this.productService = productService;
  }

  async list(req: Request<{}, {}, {}, PaginatedListDto>, res: Response) {
    try {
      const query = req.query;
      const response = await this.productService.list(query);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar produtos"] });
    }
  }

  async select(
    req: Request<{}, {}, {}, { searchTerm?: string }>,
    res: Response
  ) {
    try {
      const { searchTerm } = req.query;
      const response = await this.productService.select(searchTerm);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao listar produtos"] });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const { productId } = req.params;

      if (!productId) {
        throw new GeneralError("O produto não existe ou foi deletado");
      }
      const response = await this.productService.findById(Number(productId));
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao buscar o produto"] });
    }
  }

  async create(req: Request<{}, {}, CreateProductDto>, res: Response) {
    try {
      const response = await this.productService.create(req.body);
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao criar o produto"] });
    }
  }

  async update(
    req: Request<{ productId: number }, {}, CreateProductDto>,
    res: Response
  ) {
    try {
      const { productId } = req.params;

      if (!productId) {
        throw new GeneralError("O produto não existe ou foi deletado");
      }
      const response = await this.productService.update(
        Number(productId),
        req.body
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao atualizar o produto"] });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { productId } = req.params;

      if (!productId) {
        throw new GeneralError("O produto não existe ou foi deletado");
      }
      const response = await this.productService.delete(
        Number(productId),
        req.user
      );
      res.json(response);
    } catch (error) {
      console.log(error);
      if (error instanceof GeneralError) {
        return res.status(400).json({ message: [error.message] });
      }
      res.status(500).json({ message: ["Erro ao excluir o produto"] });
    }
  }
}
