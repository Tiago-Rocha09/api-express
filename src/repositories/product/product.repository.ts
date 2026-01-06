import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { ProductListReponseDto } from "../../dto/product-list-response.dto.js";
import { CreateProductDto } from "../../dto/create-product.dto.js";

export abstract class ProductRepository {
  abstract list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<ProductListReponseDto>>;
  abstract select(searchTerm?: string): Promise<ProductListReponseDto[]>;
  abstract findById(productId: number): Promise<ProductListReponseDto>;
  abstract update(
    id: number,
    data: CreateProductDto
  ): Promise<ProductListReponseDto>;
  abstract create(data: CreateProductDto): Promise<ProductListReponseDto>;
  abstract delete(productId: number, userId: number): Promise<void>;
}
