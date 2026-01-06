import { ProductListReponseDto } from "../dto/product-list-response.dto.js";
import { ProductParams } from "../types/product.type.js";

export class Product {
  private _id: number;
  private _description: string;

  private _active?: boolean;
  private _unit: string;
  private _price: number;
  private _createdAt: string;

  constructor(params: ProductParams) {
    this.id = params.id;
    this.description = params.description;
    this.price = params.price;
    this.unit = params.unit;
    this.createdAt = params.createdAt;
    this.active = params.active;
  }

  toJson(): ProductListReponseDto {
    return {
      id: this.id,
      description: this.description,
      price: this.price,
      unit: this.unit,
      createdAt: this.createdAt,
      active: this.active,
    };
  }

  toSelectJson(): ProductListReponseDto {
    return {
      id: this.id,
      description: this.description,
      price: this.price,
      unit: this.unit,
      active: this.active,
    };
  }

  toUpsertQuery() {
    return {
      descricao: this.description,
      preco_unitario: this.price,
      unidade: this.unit,
      ativo: this.active,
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
   * Getter description
   * @return {string}
   */
  public get description(): string {
    return this._description;
  }

  /**
   * Setter description
   * @param {string} value
   */
  public set description(value: string) {
    this._description = value;
  }

  /**
   * Getter createdAt
   * @return {string}
   */
  public get createdAt(): string {
    return this._createdAt;
  }

  /**
   * Setter createdAt
   * @param {string} value
   */
  public set createdAt(value: string) {
    this._createdAt = value;
  }

  /**
   * Getter active
   * @return {boolean}
   */
  public get active(): boolean {
    return this._active;
  }

  /**
   * Setter active
   * @param {boolean} value
   */
  public set active(value: boolean) {
    this._active = value;
  }

  /**
   * Getter unit
   * @return {string}
   */
  public get unit(): string {
    return this._unit;
  }

  /**
   * Setter unit
   * @param {string} value
   */
  public set unit(value: string) {
    this._unit = value;
  }

  /**
   * Getter price
   * @return {number}
   */
  public get price(): number {
    return this._price;
  }

  /**
   * Setter price
   * @param {number} value
   */
  public set price(value: number) {
    this._price = Number(value);
  }
}
