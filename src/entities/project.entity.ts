import { ProjectParams } from "../types/project.type.js";

export class Project {
  private _id: number;
  private _name: string;

  private _active?: boolean;
  private _description?: string;
  private _place?: string;
  private _createdAt: string;

  constructor(params: ProjectParams) {
    this._id = params.id;
    this._name = params.name;
    this._description = params.description;
    this._place = params.place;
    this._createdAt = params.createdAt;
    this._active = params.active;
  }

  toJson() {
    return {
      id: this._id,
      active: this._active,
      name: this.name,
      description: this.description,
      place: this.place,
    };
  }

  toSelectJson() {
    return {
      value: this._id,
      label: this.name,
    };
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
   * Getter place
   * @return {string}
   */
  public get place(): string {
    return this._place;
  }

  /**
   * Setter place
   * @param {string} value
   */
  public set place(value: string) {
    this._place = value;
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
