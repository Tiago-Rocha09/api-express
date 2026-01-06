import { CommentParams } from "../types/comment.type.js";

export class Comment {
  private _id: number;
  private _relatedRegisterId: number;
  private _createdBy: number;
  private _type: string;
  private _comment: string;

  constructor(params: CommentParams) {
    this.id = params.id;
    this.relatedRegisterId = params.relatedRegisterId;
    this.type = params.type;
    this.comment = params.comment;
    this.createdBy = params.createdBy;
  }

  toJson() {
    return {
      id: this._id,
      relatedRegisterId: this.relatedRegisterId,
      type: this.type,
      comment: this.comment,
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
      id_registro_relacionado: this.relatedRegisterId,
      tipo: this.type,
      comentario: this.comment,
      criado_por: this.createdBy,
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
   * Getter relatedRegisterId
   * @return {number}
   */
  public get relatedRegisterId(): number {
    return this._relatedRegisterId;
  }

  /**
   * Setter relatedRegisterId
   * @param {number} value
   */
  public set relatedRegisterId(value: number) {
    this._relatedRegisterId = value;
  }

  /**
   * Getter type
   * @return {string}
   */
  public get type(): string {
    return this._type;
  }

  /**
   * Setter type
   * @param {string} value
   */
  public set type(value: string) {
    this._type = value;
  }

  /**
   * Getter comment
   * @return {string}
   */
  public get comment(): string {
    return this._comment;
  }

  /**
   * Setter comment
   * @param {string} value
   */
  public set comment(value: string) {
    this._comment = value;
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
}
