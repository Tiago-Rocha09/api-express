import { PurchaseOrderItemResponseDto } from "../dto/purchase-order-item-response.dto.js";
import { PurchaseOrderParams } from "../types/purchaseOrder.type.js";

export class PurchaseOrder {
  private _id: number;
  private _orderId: number;
  private _supplierId: number;
  private _totalPrice: number;
  private _createdBy: number;
  private _createdAt: string;
  private _items: PurchaseOrderItemResponseDto[];

  static TYPE_FILE_UPLOAD = "ordem_de_compra";

  constructor(params: PurchaseOrderParams) {
    this.id = params.id;
    this.orderId = params.orderId;
    this.supplierId = params.supplierId;
    this.totalPrice = params.totalPrice;
    this.createdAt = params.createdAt;
    this.createdBy = params.createdBy;
    this.items = params.items;
  }

  toJson() {
    return {
      id: this.id,
      orderId: this.orderId,
      supplierId: this.supplierId,
      totalPrice: this.totalPrice,
      createdAt: this.createdAt,
      createdBy: this.createdBy,
    };
  }

  toResponseJson(extraFields) {
    const defaultFields = this.toJson();
    return {
      ...extraFields,
      ...defaultFields,
    };
  }

  toInsertQuery() {
    return {
      id_pedido: this.orderId,
      id_fornecedor: this.supplierId,
      valor_total: this.totalPrice,
      criado_por: this.createdBy,
    };
  }

  getotalPrice(): number {
    return this.items.reduce((prev, cur) => {
      return prev + cur.unitPrice * cur.quantity;
    }, 0);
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
   * Getter supplierId
   * @return {number}
   */
  public get supplierId(): number {
    return this._supplierId;
  }

  /**
   * Setter supplierId
   * @param {number} value
   */
  public set supplierId(value: number) {
    this._supplierId = value;
  }

  /**
   * Getter totalPrice
   * @return {number}
   */
  public get totalPrice(): number {
    return this._totalPrice;
  }

  /**
   * Setter totalPrice
   * @param {number} value
   */
  public set totalPrice(value: number) {
    this._totalPrice = Number(value);
  }

  /**
   * Getter createdBy
   * @return {number}
   */
  public get createdBy(): number {
    return this._createdBy;
  }

  /**
   * Setter createdBy
   * @param {number} value
   */
  public set createdBy(value: number) {
    this._createdBy = value;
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
   * Getter items
   * @return {PurchaseOrderItemResponseDto[]}
   */
  public get items(): PurchaseOrderItemResponseDto[] {
    return this._items;
  }

  /**
   * Setter items
   * @param {PurchaseOrderItemResponseDto[]} value
   */
  public set items(value: PurchaseOrderItemResponseDto[]) {
    this._items = value;
  }
}
