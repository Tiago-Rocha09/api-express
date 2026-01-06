import { QuoteParams } from "../types/quote.type.js";

export class Quote {
  private _id: number;
  private _description: string;
  private _items: number[];
  private _createdAt: string;

  static StatusOrderCreated = 2;
  static TypeComment = "pedido";

  constructor(params: QuoteParams) {
    this.id = params.id;
    this.description = params.description;
    this.items = params.items;
    this.createdAt = params.createdAt;
  }

  toJson() {
    return {
      id: this.id,
      description: this.description,
      createdAt: this.createdAt,
      items: this.items,
    };
  }

  toInsertQuery() {
    return { descricao: this.description };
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
   * Getter items
   * @return {number[]}
   */
  public get items(): number[] {
    return this._items;
  }

  /**
   * Setter items
   * @param {number[]} value
   */
  public set items(value: number[]) {
    this._items = value;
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
}
