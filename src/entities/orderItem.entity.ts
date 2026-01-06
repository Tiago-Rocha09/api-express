import { OrderItemDto } from "../dto/order-item.dto.js";
import { OrderItemParams } from "../types/orderItem.type.js";

export class OrderItem {
  private _id: number;
  private _description: string;
  private _unit: string;
  private _observation: string;
  private _productId: number;
  private _unitPrice: number;
  private _quantity: number;
  private _orderId: number;

  constructor(params: OrderItemParams) {
    this.id = params.id;
    this.orderId = params.orderId;
    this.unitPrice = params.unitPrice;
    this.description = params.description;
    this.unit = params.unit;
    this.quantity = params.quantity;
    this.productId = params.productId;
    this.observation = params.observation;
  }

  toJson(): OrderItemDto {
    return {
      id: this.id,
      orderId: this.orderId,
      description: this.description,
      unitPrice: this.unitPrice,
      unit: this.unit,
      productId: this.productId,
      quantity: this.quantity,
      observation: this.observation,
    };
  }

  toSelectJson() {
    return {
      value: this._id,
      label: this.description,
    };
  }

  toUpsertQuery() {
    return {
      id_pedido: this.orderId,
      id_produto: this.productId,
      descricao: this.description,
      unidade: this.unit,
      quantidade: this.quantity,
      preco_unitario: this.unitPrice,
      observacao: this.observation || null,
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
   * Getter unit
   * @return {number}
   */
  public get unitPrice(): number {
    return this._unitPrice;
  }

  /**
   * Setter unit
   * @param {number} value
   */
  public set unitPrice(value: number) {
    this._unitPrice = Number(value);
  }

  /**
   * Getter quantity
   * @return {number}
   */
  public get quantity(): number {
    return this._quantity;
  }

  /**
   * Setter quantity
   * @param {number} value
   */
  public set quantity(value: number) {
    this._quantity = Number(value);
  }

  /**
   * Getter orderId
   * @return {number}
   */
  public get orderId(): number {
    return this._orderId;
  }

  /**
   * Setter orderId
   * @param {number} value
   */
  public set orderId(value: number) {
    this._orderId = value;
  }

  /**
   * Getter productId
   * @return {number}
   */
  public get productId(): number {
    return this._productId;
  }

  /**
   * Setter productId
   * @param {number} value
   */
  public set productId(value: number) {
    this._productId = value;
  }

  /**
   * Getter observation
   * @return {string}
   */
  public get observation(): string {
    return this._observation;
  }

  /**
   * Setter observation
   * @param {string} value
   */
  public set observation(value: string) {
    this._observation = value;
  }
}
