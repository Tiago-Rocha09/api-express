import { SupplierResponseDto } from "../dto/supplier-response.dto.js";
import { SupplierParams } from "../types/supplier.type.js";

export class Supplier {
  private _id: number;
  private _cnpj: string;
  private _companyName: string;
  private _email: string;
  private _phone: string;

  constructor(params: SupplierParams) {
    this.id = params.id;
    this.companyName = params.companyName;
    this.email = params.email;
    this.phone = params.phone;
    this.cnpj = params.cnpj;
  }

  toJson(): SupplierResponseDto {
    return {
      id: this.id,
      companyName: this.companyName,
      email: this.email,
      phone: this.phone,
      cnpj: this.cnpj,
    };
  }
  /**
   * Getter id
   * @return {number}
   */
  public get id(): number {
    return this._id;
  }

  /**
   * Setter id
   * @param {number} value
   */
  public set id(value: number) {
    this._id = value;
  }

  /**
   * Getter companyName
   * @return {string}
   */
  public get companyName(): string {
    return this._companyName;
  }

  /**
   * Setter companyName
   * @param {string} value
   */
  public set companyName(value: string) {
    this._companyName = value;
  }

  /**
   * Getter email
   * @return {string}
   */
  public get email(): string {
    return this._email;
  }

  /**
   * Setter email
   * @param {string} value
   */
  public set email(value: string) {
    this._email = value;
  }

  /**
   * Getter phone
   * @return {string}
   */
  public get phone(): string {
    return this._phone;
  }

  /**
   * Setter phone
   * @param {string} value
   */
  public set phone(value: string) {
    this._phone = value;
  }

  /**
   * Getter cnpj
   * @return {string}
   */
  public get cnpj(): string {
    return this._cnpj;
  }

  /**
   * Setter cnpj
   * @param {string} value
   */
  public set cnpj(value: string) {
    this._cnpj = value;
  }
}
