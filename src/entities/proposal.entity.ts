import { ProposalItemParams } from "../types/proposalItem.type.js";
import { ProposalParams } from "../types/proposal.type.js";
import { ProposalResponseDto } from "../dto/proposal-response.dto.js";
import { FileUploadResponseDto } from "../dto/file-upload-response.dto.js";

export class Proposal {
  private _id: number;
  private _supplierId: number;
  private _paymentConditionId: number;
  private _orderId: number;
  private _quoteId: number;
  private _items: ProposalItemParams[];
  private _files: FileUploadResponseDto[];
  private _createdAt: string;
  private _supplierName: string;

  static TYPE_FILE_UPLOAD = "proposta";

  constructor(params: ProposalParams) {
    this.id = params.id;
    this.supplierId = params.supplierId;
    this.items = params.items;
    this.orderId = params.orderId;
    this.paymentConditionId = params.paymentConditionId;
    this.createdAt = params.createdAt;
    this.quoteId = params.quoteId;
  }

  totalPrice(): number {
    return this.items.reduce((prev, cur) => {
      return prev + cur.unitPrice * cur.quantity;
    }, 0);
  }

  toJson(): ProposalResponseDto {
    return {
      id: this.id,
      supplierId: this.supplierId,
      items: this.items,
      files: this.files,
      createdAt: this.createdAt,
      orderId: this.orderId,
      paymentConditionId: this.paymentConditionId,
      totalPrice: this.totalPrice(),
      supplierName: this.supplierName,
      quoteId: this.quoteId,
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
      id_pedido: this.orderId,
      id_fornecedor: this.supplierId,
      valor_total: this.totalPrice(),
      id_condicao_pagamento: this.paymentConditionId,
      id_cotacao: this.quoteId || null,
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
   * Getter supplierId
   * @return {number}
   */
  public get supplierId(): number {
    return this._supplierId;
  }

  /**
   * Setter supplierId
   * @param {number} value
   */
  public set supplierId(value: number) {
    this._supplierId = value;
  }

  /**
   * Getter items
   * @return {ProposalItemParams[]}
   */
  public get items(): ProposalItemParams[] {
    return this._items;
  }

  /**
   * Setter items
   * @param {ProposalItemParams[]} value
   */
  public set items(value: ProposalItemParams[]) {
    this._items = value;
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
   * Getter supplierName
   * @return {string}
   */
  public get supplierName(): string {
    return this._supplierName;
  }

  /**
   * Setter supplierName
   * @param {string} value
   */
  public set supplierName(value: string) {
    this._supplierName = value;
  }

  /**
   * Getter files
   * @return {FileUploadResponseDto[]}
   */
  public get files(): FileUploadResponseDto[] {
    return this._files;
  }

  /**
   * Setter files
   * @param {FileUploadResponseDto[]} value
   */
  public set files(value: FileUploadResponseDto[]) {
    this._files = value;
  }

  /**
   * Getter paymentConditionId
   * @return {number}
   */
  public get paymentConditionId(): number {
    return this._paymentConditionId;
  }

  /**
   * Setter paymentConditionId
   * @param {number} value
   */
  public set paymentConditionId(value: number) {
    this._paymentConditionId = value;
  }

  /**
   * Getter quoteId
   * @return {number}
   */
  public get quoteId(): number {
    return this._quoteId;
  }

  /**
   * Setter quoteId
   * @param {number} value
   */
  public set quoteId(value: number) {
    this._quoteId = value;
  }
}
