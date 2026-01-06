import { Knex } from "knex";
import { SupplierRepository } from "./supplier.repository.js";
import { Supplier } from "../../entities/supplier.entity.js";
import { SupplierDto } from "../../dto/supplier.dto.js";
import { onlyNumbersAndLetters } from "../../util/strings.js";

export class SupplierRepositoryKnex implements SupplierRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(data: SupplierDto, trx: Knex.Transaction): Promise<Supplier> {
    try {
      const result = await trx("fornecedores").insert({
        cnpj: onlyNumbersAndLetters(data.cnpj),
        razao_social: data.companyName,
        email: data.email,
        telefone: data.phone,
      });
      return new Supplier({ id: result[0], ...data });
    } catch (error) {
      console.log(error);
      throw error;

      return null;
    }
  }

  async findByCnpj(cnpj: string): Promise<Supplier> {
    try {
      const parsedCnpj = onlyNumbersAndLetters(cnpj);
      const result = await this.connection("fornecedores")
        .select({
          id: "id",
          cnpj: "cnpj",
          companyName: "razao_social",
          email: "email",
          phone: "telefone",
        })
        .where({ cnpj: parsedCnpj })
        .first();
      return new Supplier(result);
    } catch (error) {
      console.log({ error });

      return null;
    }
  }

  async update(
    cnpj: string,
    data: SupplierDto,
    trx: Knex.Transaction
  ): Promise<void> {
    try {
      const parsedCnpj = onlyNumbersAndLetters(cnpj);
      await trx("fornecedores")
        .where({
          cnpj: parsedCnpj,
        })
        .update({
          razao_social: data.companyName,
          email: data.email,
          telefone: data.phone,
        });
    } catch (error) {
      console.log(error);
      throw error;

      return null;
    }
  }
}
