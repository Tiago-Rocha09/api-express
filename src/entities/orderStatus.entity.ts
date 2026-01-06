import { SelectOptionDto } from "../dto/select-option.dto.js";
import { OrderStatusParams } from "../types/orderStatus.type.js";

export class OrderStatus {
  private _id: number;

  private _active?: boolean;
  private _description?: string;

  constructor(params: OrderStatusParams) {
    this._id = params.id;
    this._description = params.description;
    this._active = params.active;
  }

  toJson() {
    return {
      id: this._id,
      active: this._active,
      description: this.description,
    };
  }

  toSelectJson(): SelectOptionDto {
    return {
      value: this._id,
      label: this.description,
    };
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
