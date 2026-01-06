import { ProposalItemResponseDto } from "../dto/proposal-item-response.dto.js";
import { ProposalItemParams } from "../types/proposalItem.type.js";

export class ProposalItem {
  private _id: number;
  private _proposalId: number;
  private _orderItemId: number;
  private _observation: string;
  private _unitPrice: number;
  private _quantity: number;
  private _accepted: boolean;
  private _acceptedBy: number;
  private _acceptedByName: string;

  constructor(params: ProposalItemParams) {
    this.id = params.id;
    this.proposalId = params.proposalId;
    this.orderItemId = params.orderItemId;
    this.unitPrice = params.unitPrice;
    this.quantity = params.quantity;
    this.observation = params.observation;
    this.accepted = params.accepted;
  }

  toJson(): ProposalItemResponseDto {
    return {
      id: this.id,
      proposalId: this.proposalId,
      orderItemId: this.orderItemId,
      unitPrice: this.unitPrice,
      quantity: this.quantity,
      observation: this.observation,
      accepted: this.accepted,
      acceptedBy: this.acceptedBy,
      acceptedByName: this.acceptedByName,
    };
  }

  toInsertQuery() {
    return {
      id_proposta: this.proposalId,
      id_item_pedido: this.orderItemId,
      preco_unitario: this.unitPrice,
      quantidade: this.quantity,
      observacao: this.observation,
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
   * Getter unit
   * @return {number}
   */
  public get unitPrice(): number {
    return this._unitPrice;
  }

  /**
   * Setter unit
   * @param {number} value
   */
  public set unitPrice(value: number) {
    this._unitPrice = Number(value);
  }

  /**
   * Getter quantity
   * @return {number}
   */
  public get quantity(): number {
    return this._quantity;
  }

  /**
   * Setter quantity
   * @param {number} value
   */
  public set quantity(value: number) {
    this._quantity = Number(value);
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
   * Getter orderItemId
   * @return {number}
   */
  public get orderItemId(): number {
    return this._orderItemId;
  }

  /**
   * Setter orderItemId
   * @param {number} value
   */
  public set orderItemId(value: number) {
    this._orderItemId = value;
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
   * Getter accepted
   * @return {boolean}
   */
  public get accepted(): boolean {
    return this._accepted;
  }

  /**
   * Setter accepted
   * @param {boolean} value
   */
  public set accepted(value: boolean) {
    this._accepted = value;
  }

  /**
   * Getter acceptedBy
   * @return {number}
   */
  public get acceptedBy(): number {
    return this._acceptedBy;
  }

  /**
   * Setter acceptedBy
   * @param {number} value
   */
  public set acceptedBy(value: number) {
    this._acceptedBy = value;
  }

  /**
   * Getter acceptedByName
   * @return {string}
   */
  public get acceptedByName(): string {
    return this._acceptedByName;
  }

  /**
   * Setter acceptedByName
   * @param {string} value
   */
  public set acceptedByName(value: string) {
    this._acceptedByName = value;
  }
}
