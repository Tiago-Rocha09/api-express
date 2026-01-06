import { QuoteItemParams } from "../types/quoteItem.type.js";

export class QuoteItem {
  private _id: number;
  private _orderItemId: number;
  private _quoteId: number;

  constructor(params: QuoteItemParams) {
    this.id = params.id;
    this.orderItemId = params.orderItemId;
    this.quoteId = params.quoteId;
  }

  toJson() {
    return {
      id: this.id,
      orderItemId: this.orderItemId,
      quoteId: this.quoteId,
    };
  }

  // toSelectJson() {
  //   return {
  //     value: this._id,
  //     label: this.description,
  //   };
  // }

  toUpsertQuery() {
    return {
      id_cotacao: this.quoteId,
      id_item_pedido: this.orderItemId,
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
   * Getter quoteId
   * @return {number}
   */
  public get quoteId(): number {
    return this._quoteId;
  }

  /**
   * Setter quoteId
   * @param {number} value
   */
  public set quoteId(value: number) {
    this._quoteId = value;
  }
}
