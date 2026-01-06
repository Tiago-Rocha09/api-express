import { UserProjectParams } from "../types/userProject.type.js";

export class ProjectUser {
  private _userId: number;
  private _projectId: number;

  constructor(params: UserProjectParams) {
    this.userId = params.userId;
    this.projectId = params.projectId;
  }

  toJson() {
    return {
      userId: this.userId,
      projectId: this.projectId,
    };
  }

  toResponseJson(extraFields) {
    const defaultFields = this.toJson();
    return {
      ...extraFields,
      ...defaultFields,
    };
  }

  toInsertQuery(createdBy: number) {
    return {
      id_usuario: this.userId,
      id_projeto: this.projectId,
      criado_por: createdBy
    };
  }

  static toSelectQuery() {
    return {
      userId: "id_usuario",
      projectId: "id_projeto",
    };
  }

  /**
   * Getter userId
   * @return {number}
   */
  public get userId(): number {
    return this._userId;
  }

  /**
   * Setter userId
   * @param {number} value
   */
  public set userId(value: number) {
    this._userId = value;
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
}
