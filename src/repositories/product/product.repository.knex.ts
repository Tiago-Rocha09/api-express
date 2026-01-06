import { Knex } from "knex";
import { ProductRepository } from "./product.repository.js";
import { ProductListReponseDto } from "../../dto/product-list-response.dto.js";
import { Product } from "../../entities/product.entity.js";
import { PaginatedListDto } from "../../dto/paginated-list.dto.js";
import { PaginatedResponseDto } from "../../dto/paginated-response.dto.js";
import { CreateProductDto } from "../../dto/create-product.dto.js";

export class ProductRepositoryKnex implements ProductRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async list(
    query?: PaginatedListDto
  ): Promise<PaginatedResponseDto<ProductListReponseDto>> {
    try {
      const { page = 1, perPage = 10, searchTerm } = query || {};
      const offset = (page - 1) * perPage;

      let baseQuery = this.connection("produtos")
        .where({ ativo: 1 })
        .whereNull("deletado_em");

      if (searchTerm) {
        baseQuery = baseQuery.whereRaw("descricao LIKE ?", [`%${searchTerm}%`]);
      }

      // Query to get total count
      const totalItemsResult = await baseQuery
        .clone()
        .count({ count: "*" })
        .first();
      const totalItems = totalItemsResult?.count || 0;

      // Calculate last page
      const lastPage = Math.ceil(totalItems / perPage);
      // Query to get paginated results
      const result = await baseQuery
        .select({
          id: "produtos.id",
          description: "produtos.descricao",
          price: "produtos.preco_unitario",
          unit: "produtos.unidade",
          active: "produtos.ativo",
        })
        .orderBy("descricao")
        .limit(perPage)
        .offset(offset);

      const items = result.map((item) => new Product(item).toSelectJson());

      return {
        items,
        totalItems,
        lastPage,
      };
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async select(searchTerm?: string): Promise<ProductListReponseDto[]> {
    try {
      const query = this.connection("produtos")
        .select({
          id: "produtos.id",
          description: "produtos.descricao",
          price: "produtos.preco_unitario",
          unit: "produtos.unidade",
          active: "produtos.ativo",
        })
        .where({ ativo: 1 })
        .whereNull("deletado_em")
        .orderBy("descricao");

      if (searchTerm) {
        query.whereRaw("descricao LIKE ?", [`%${searchTerm}%`]);
      }

      const result = await query;

      return result.map((item) => new Product(item).toSelectJson());
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async findById(id: number): Promise<ProductListReponseDto> {
    try {
      const result = await this.connection("produtos")
        .select({
          id: "produtos.id",
          description: "produtos.descricao",
          price: "produtos.preco_unitario",
          unit: "produtos.unidade",
          active: "produtos.ativo",
        })
        .where({ id })
        .whereNull("deletado_em")
        .first();

      return new Product(result).toJson();
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async update(
    id: number,
    data: CreateProductDto
  ): Promise<ProductListReponseDto> {
    try {
      const product = new Product({ ...data, id });
      await this.connection("produtos")
        .update(product.toUpsertQuery())
        .where({ id });

      return product.toJson();
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async create(data: CreateProductDto): Promise<ProductListReponseDto> {
    try {
      const product = new Product({ ...data });
      const result = await this.connection("produtos").insert(
        product.toUpsertQuery()
      );

      product.id = result[0];

      return product.toJson();
    } catch (error) {
      console.log(error);

      return null;
    }
  }

  async delete(productId: number, userId: number): Promise<void> {
    try {
      const time = new Date();
      await this.connection("produtos")
        .where({
          id: productId,
        })
        .update({
          deletado_em: time,
          deletado_por: userId,
        });
    } catch (error) {
      console.log(error);

      return null;
    }
  }
}
