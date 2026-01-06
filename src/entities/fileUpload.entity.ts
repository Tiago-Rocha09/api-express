import path from "path";
import { FileUploadParams } from "../types/fileUpload.type.js";
import { Proposal } from "./proposal.entity.js";
import { PurchaseOrder } from "./purchaseOrder.entity.js";

export class FileUpload {
  private _id: number;
  private _relatedRegisterId: number;
  private _name: string;
  private _type: string;
  private _observation: string;

  static AwsFolder = {
    [Proposal.TYPE_FILE_UPLOAD]: "propostas",
    [PurchaseOrder.TYPE_FILE_UPLOAD]: "ordens_de_compra",
  };

  constructor(params: FileUploadParams) {
    this.id = params.id;
    this.name = params.name;
    this.relatedRegisterId = params.relatedRegisterId;
    this.type = params.type;
    this.observation = params.observation;
  }

  toJson() {
    return {
      id: this._id,
      relatedRegisterId: this.relatedRegisterId,
      type: this.type,
      observation: this.observation,
      url: this.fileUrl(),
    };
  }

  toInsertQuery() {
    return {
      id_registro_relacionado: this.relatedRegisterId,
      nome: this.name,
      tipo: this.type,
      observacao: this.observation,
    };
  }

  fileName() {
    return `${FileUpload.AwsFolder[this.type]}/${this.name}`;
  }

  fileUrl() {
    return `${process.env.AWS_CLOUDFRONT_DNS}/${
      FileUpload.AwsFolder[this.type]
    }/${this.name}`;
  }

  generateFileName() {
    const timestamp = Date.now();
    // Concatenate the file name with the timestamp
    const ext = path.extname(this.name);
    const nameWithoutExt = path.basename(this.name, ext);

    // Concatenate the name with the timestamp and the extension
    const fileNameWithTimestamp = `${nameWithoutExt}-${this.relatedRegisterId}-${timestamp}${ext}`;

    this.name = fileNameWithTimestamp;
    return this.fileName();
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
}
