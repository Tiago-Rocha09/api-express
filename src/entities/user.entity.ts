import { UserParams } from "../types/user.type.js";

export class User {
  private _id: number;
  private _name: string;
  private _email: string;
  private _password: string;
  private _roleId: number;
  private _roleName: string;
  private _createdAt: string;
  private _projectIds: number[];

  constructor(params: UserParams) {
    this.id = params.id;
    this.name = params.name;
    this.email = params.email;
    this.password = params.password;
    this.roleId = params.roleId;
    this.roleName = params.roleName;
    this.createdAt = params.createdAt;
    this.projectIds = params.projectIds;
  }

  toJson() {
    return {
      id: this._id,
      name: this.name,
      email: this.email,
      roleId: this.roleId,
      roleName: this.roleName,
      createdAt: this.createdAt,
      projectIds: this.projectIds,
    };
  }

  toInsertQuery() {
    return {
      nome: this.name,
      email: this.email,
      senha: this.password,
      id_funcao: this.roleId,
    };
  }

  static toSelectQuery() {
    return {
      id: "usuarios.id",
      name: "usuarios.nome",
      email: "usuarios.email",
      roleId: "usuarios.id_funcao",
      roleName: "funcoes.nome",
      password: "usuarios.senha",
      createdAt: "usuarios.criado_em",
    };
  }

  toUpdateQuery(updatedBy: number) {
    return {
      nome: this.name,
      email: this.email,
      id_funcao: this.roleId,
      atualizado_por: updatedBy,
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
   * Getter email
   * @return {string}
   */
  public get email(): string {
    return this._email;
  }

  /**
   * Setter email
   * @param {string} value
   */
  public set email(value: string) {
    this._email = value;
  }

  /**
   * Getter password
   * @return {string}
   */
  public get password(): string {
    return this._password;
  }

  /**
   * Setter password
   * @param {string} value
   */
  public set password(value: string) {
    this._password = value;
  }

  /**
   * Getter role
   * @return {number}
   */
  public get roleId(): number {
    return this._roleId;
  }

  /**
   * Setter role
   * @param {number} value
   */
  public set roleId(value: number) {
    this._roleId = value;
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
   * Getter roleName
   * @return {string}
   */
  public get roleName(): string {
    return this._roleName;
  }

  /**
   * Setter roleName
   * @param {string} value
   */
  public set roleName(value: string) {
    this._roleName = value;
  }

  /**
   * Getter projectIds
   * @return {number[]}
   */
  public get projectIds(): number[] {
    return this._projectIds;
  }

  /**
   * Setter projectIds
   * @param {number[]} value
   */
  public set projectIds(value: number[]) {
    this._projectIds = value;
  }
}
