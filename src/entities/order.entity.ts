import { OrderItemParams } from "../types/orderItem.type.js";
import { OrderParams } from "../types/order.type.js";

export class Order {
  private _id: number;
  private _projectId: number;
  private _date: string;
  private _processNumber: string;
  private _status: number;
  private _priority: number;
  private _observation?: string;
  private _items?: OrderItemParams[];
  private _createdAt?: string;

  static StatusOrderCreated = 2;
  static StatusAvailableToQuote = [1, 2, 3, 4];
  static TypeComment = "pedido";

  constructor(params: OrderParams) {
    this.id = params.id;
    this.projectId = params.projectId;
    this.priorityId = params.priorityId;
    this.date = params.date;
    this.processNumber = params.processNumber;
    this.observation = params.observation;
    this.items = params.items;
    this.status = params.status;
    this.createdAt = params.createdAt;
  }

  toJson() {
    return {
      id: this.id,
      observation: this.observation,
      projectId: this.projectId,
      date: this.date,
      processNumber: this.processNumber,
      status: this.status,
      createdAt: this.createdAt,
      items: this.items,
    };
  }

  toSelectJson() {
    return {
      value: this.id,
      label: this._projectId,
    };
  }

  toInsertQuery() {
    return {
      id_projeto: this.projectId,
      id_prioridade: this.priorityId,
      data: this.date,
      numero_do_processo: this.processNumber,
      observacao: this.observation ?? null,
      id_status: this.status ?? null,
    };
  }

  toUpdateQuery() {
    return {
      id_projeto: this.projectId,
      data: this.date,
      numero_do_processo: this.processNumber,
      observacao: this.observation ?? null,
      id_prioridade: this.priorityId,
    };
  }

  /**
   * Getter priorityId
   * @return {number}
   */
  public get priorityId(): number {
    return this._priority;
  }

  /**
   * Setter priorityId
   * @param {number} value
   */
  public set priorityId(value: number) {
    this._priority = value;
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
   * Getter projectId
   * @return {number}
   */
  public get projectId(): number {
    return this._projectId;
  }

  /**
   * Setter projectId
   * @param {number} value
   */
  public set projectId(value: number) {
    this._projectId = value;
  }

  /**
   * Getter date
   * @return {Date}
   */
  public get date(): Date {
    if (!this._date) return null;
    return new Date(this._date);
  }

  /**
   * Setter date
   * @param {string} value
   */
  public set date(value: string) {
    this._date = value;
  }

  /**
   * Getter processNumber
   * @return {string}
   */
  public get processNumber(): string {
    return this._processNumber;
  }

  /**
   * Setter processNumber
   * @param {string} value
   */
  public set processNumber(value: string) {
    this._processNumber = value;
  }

  /**
   * Getter items
   * @return {OrderItemParams[]}
   */
  public get items(): OrderItemParams[] {
    return this._items;
  }

  /**
   * Setter items
   * @param {OrderItemParams[]} value
   */
  public set items(value: OrderItemParams[]) {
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

  /**
   * Getter status
   * @return {number}
   */
  public get status(): number {
    return this._status;
  }

  /**
   * Setter status
   * @param {number} value
   */
  public set status(value: number) {
    this._status = value;
  }
}
