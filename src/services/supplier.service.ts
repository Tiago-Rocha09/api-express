import { GeneralError } from "../errors/general.error.js";
import { SupplierRepository } from "../repositories/supplier/supplier.repository.js";

export class SupplierService {
  private supplierRepository: SupplierRepository;
  constructor(supplierRepository: SupplierRepository) {
    this.supplierRepository = supplierRepository;
  }

  async findByCnpj(cnpj: string) {
    const supplier = await this.supplierRepository.findByCnpj(cnpj);
    if (!supplier) {
      throw new GeneralError("O fornecedor não existe ou foi deletado", 404);
    }
    return supplier.toJson();
  }
}
