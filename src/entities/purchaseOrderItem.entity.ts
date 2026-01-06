import { PurchaseOrderItemParams } from "../types/purchaseOrderItem.type.js";
import { PurchaseOrderItemResponseDto } from "../dto/purchase-order-item-response.dto.js";

export class PurchaseOrderItem {
  private _id: number;
  private _purchaseOrderId: number;
  private _orderItemId: number;
  private _observation: string;
  private _unitPrice: number;
  private _quantity: number;

  constructor(params: PurchaseOrderItemParams) {
    this.id = params.id;
    this.purchaseOrderId = params.purchaseOrderId;
    this.orderItemId = params.orderItemId;
    this.unitPrice = params.unitPrice;
    this.quantity = params.quantity;
    this.observation = params.observation;
  }

  toJson(): PurchaseOrderItemResponseDto {
    return {
      id: this.id,
      purchaseOrderId: this.purchaseOrderId,
      orderItemId: this.orderItemId,
      unitPrice: this.unitPrice,
      quantity: this.quantity,
      observation: this.observation,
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
      id_ordem_de_compra: this.purchaseOrderId,
      id_item_pedido: this.orderItemId,
      preco_unitario: this.unitPrice,
      quantidade: this.quantity,
      observacao: this.observation,
    };
  }

  /**
   * Getter purchaseOrderId
   * @return {number}
   */
  public get purchaseOrderId(): number {
    return this._purchaseOrderId;
  }

  /**
   * Setter purchaseOrderId
   * @param {number} value
   */
  public set purchaseOrderId(value: number) {
    this._purchaseOrderId = value;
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
   * Getter orderItemId
   * @return {number}
   */
  public get orderItemId(): number {
    return this._orderItemId;
  }

  /**
   * Setter orderItemId
   * @param {number} value
   */
  public set orderItemId(value: number) {
    this._orderItemId = value;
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
