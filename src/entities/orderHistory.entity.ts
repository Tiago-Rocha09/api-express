import { OrderHistoryParams } from "../types/orderHistory.type.js";

export class OrderHistory {
  private _id: number;
  private _orderId: number;
  private _userId: number;
  private _proposalId: number;
  private _statusId: number;
  private _purchaseOrderId: number;
  private _type: string;
  private _description: string;
  private _observation: string;
  private _createdAt: string;

  static HistoryTypes = {
    CREATED: "criado",
    UPDATED: "atualizado",
    DELETED: "deletado",
    PROPOSAL_CREATED: "proposta_criada",
    STATUS_UPDATED: "status_atualizado",
    PURCHASE_ORDER_CREATED: "ordem_de_compra_criada",
  };

  constructor(params: OrderHistoryParams) {
    this.id = params.id;
    this.orderId = params.orderId;
    this.type = params.type;
    this.description = params.description;
    this.userId = params.userId;
    this.proposalId = params.proposalId;
    this.statusId = params.statusId;
    this.purchaseOrderId = params.purchaseOrderId;
    this.observation = params.observation;
    this.createdAt = params.createdAt;
  }

  toJson() {
    return {
      id: this.id,
      orderId: this.orderId,
      type: this.type,
      description: this.description,
      userId: this.userId,
      proposalId: this.proposalId,
      statusId: this.statusId,
      observation: this.observation,
      createdAt: this.createdAt,
    };
  }

  toInsertQuery() {
    return {
      id_pedido: this.orderId,
      tipo: this.type,
      descricao: this.description,
      id_usuario: this.userId,
      id_proposta: this.proposalId,
      id_status: this.statusId,
      observacao: this.observation,
      id_ordem_de_compra: this.purchaseOrderId,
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
   * Getter orderId
   * @return {number}
   */
  public get orderId(): number {
    return this._orderId;
  }

  /**
   * Setter orderId
   * @param {number} value
   */
  public set orderId(value: number) {
    this._orderId = value;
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
   * Getter proposalId
   * @return {number}
   */
  public get proposalId(): number {
    return this._proposalId;
  }

  /**
   * Setter proposalId
   * @param {number} value
   */
  public set proposalId(value: number) {
    this._proposalId = value;
  }

  /**
   * Getter statusId
   * @return {number}
   */
  public get statusId(): number {
    return this._statusId;
  }

  /**
   * Setter statusId
   * @param {number} value
   */
  public set statusId(value: number) {
    this._statusId = value;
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
   * Getter purchaseOrderId
   * @return {number}
   */
  public get purchaseOrderId(): number {
    return this._purchaseOrderId;
  }

  /**
   * Setter purchaseOrderId
   * @param {number} value
   */
  public set purchaseOrderId(value: number) {
    this._purchaseOrderId = value;
  }
}
