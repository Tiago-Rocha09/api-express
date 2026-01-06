import { OrderPriorityParams } from "../types/orderPriority.type.js";
import { SelectOptionDto } from "../dto/select-option.dto.js";

export class OrderPriority {
  private _id: number;
  private _priority: number;

  private _active?: boolean;
  private _description?: string;

  constructor(params: OrderPriorityParams) {
    this.id = params.id;
    this.description = params.description;
    this.active = params.active;
    this.priority = params.priority;
  }

  toJson() {
    return {
      id: this._id,
      active: this._active,
      description: this.description,
      priority: this.priority,
    };
  }

  toSelectJson(): SelectOptionDto {
    return {
      value: this._id,
      label: this.description,
    };
  }

  /**
   * Getter priority
   * @return {number}
   */
  public get priority(): number {
    return this._priority;
  }

  /**
   * Setter priority
   * @param {number} value
   */
  public set priority(value: number) {
    this._priority = value;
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
}
