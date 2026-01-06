import { GeneralError } from "../errors/general.error.js";
import { PaginatedListDto } from "../dto/paginated-list.dto.js";
import { ProductRepository } from "../repositories/product/product.repository.js";
import { CreateProductDto } from "../dto/create-product.dto.js";
import { UserRequest } from "../types/userRequest.type.js";

export class ProductService {
  private productRepository: ProductRepository;

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async list(query: PaginatedListDto) {
    const products = await this.productRepository.list(query);
    return products;
  }

  async select(searchTerm?: string) {
    const products = await this.productRepository.select(searchTerm);
    return products;
  }

  async findById(productId: number) {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new GeneralError("O produto não existe ou foi deletado");
    }
    return product;
  }

  async create(body: CreateProductDto) {
    const project = await this.productRepository.create(body);
    return { message: "Cadastro realizado com sucesso", project: project };
  }

  async update(id: number, body: CreateProductDto) {
    const project = await this.productRepository.findById(id);

    if (!project) {
      throw new GeneralError("O produto não existe ou foi deletado");
    }

    const projectUpdated = await this.productRepository.update(id, body);
    return { message: "produto atualizado!", project: projectUpdated };
  }

  async delete(orderId: number, user: UserRequest) {
    const order = await this.productRepository.findById(orderId);

    if (!order) {
      throw new GeneralError("O produto não existe ou foi deletado");
    }

    await this.productRepository.delete(orderId, user.id);
    return { message: "Produto deletado" };
  }
}
