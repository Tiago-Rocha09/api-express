import { Knex } from "knex";
import { SupplierDto } from "../../dto/supplier.dto.js";
import { Supplier } from "../../entities/supplier.entity.js";

export abstract class SupplierRepository {
  abstract create(data: SupplierDto, trx: Knex.Transaction): Promise<Supplier>;
  abstract findByCnpj(cnpj: string): Promise<Supplier>;
  abstract update(
    cnpj: string,
    data: SupplierDto,
    trx: Knex.Transaction
  ): Promise<void>;
}
