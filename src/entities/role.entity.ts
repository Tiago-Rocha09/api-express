import { SelectOptionDto } from "../dto/select-option.dto.js";
import { RoleParams } from "../types/role.type.js";

export class Role {
  private _id: number;
  private _name: string;

  static AdminRole = 1;

  constructor(params: RoleParams) {
    this.id = params.id;
    this.name = params.name;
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
}
