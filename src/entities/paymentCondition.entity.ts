import { SelectOptionDto } from "../dto/select-option.dto.js";
import { PaymentConditionsParams } from "../types/paymentConditionParams.js";

export class PaymentCondition {
  private _id: number;
  private _name: string;
  private _order: number;
  private _active: boolean;

  constructor(params: PaymentConditionsParams) {
    this.id = params.id;
    this.name = params.name;
    this.active = params.active;
    this.order = params.order;
  }

  toSelectJson(): SelectOptionDto {
    return {
      value: this._id,
      label: this.name,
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
   * Getter name
   * @return {string}
   */
  public get name(): string {
    return this._name;
  }

  /**
   * Setter name
   * @param {string} value
   */
  public set name(value: string) {
    this._name = value;
  }

  /**
   * Getter order
   * @return {number}
   */
  public get order(): number {
    return this._order;
  }

  /**
   * Setter order
   * @param {number} value
   */
  public set order(value: number) {
    this._order = value;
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
