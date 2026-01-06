import { GoogleTokenProps } from "types/authentication.type.js";
import { InstanceParams } from "../types/instance.type.js";

export class Instance {
  private _id: number | null;
  private _userId?: number;
  private _ownerId?: number;
  private _internalId?: number;
  private _apiKey?: string;
  private _name?: string;
  private _googleTokens?: string;
  private _status?: "connected" | "disconnected";
  private _automaticallySaveContactInCrm?: boolean;

  constructor(params: InstanceParams) {
    this._id = params.id;
    this._userId = params.userId;
    this._internalId = params.internalId;
    this._ownerId = params.ownerId;
    this._apiKey = params.apiKey;
    this._name = params.name;
    this._status = params.status;
    this._googleTokens = params.googleTokens;
    this._automaticallySaveContactInCrm = params.automaticallySaveContactInCrm;
  }

  /**
   * Getter id
   * @return {number }
   */
  public get id(): number {
    return this._id as number;
  }

  /**
   * Setter id
   * @param {number } value
   */
  public set id(value: number) {
    this._id = value;
  }

  /**
   * Getter userId
   * @return {number}
   */
  public get userId(): number {
    return this._userId as number;
  }

  /**
   * Setter userId
   * @param {number} value
   */
  public set userId(value: number) {
    this._userId = value;
  }

  /**
   * Getter ownerId
   * @return {number}
   */
  public get ownerId(): number | null {
    return this._ownerId ?? null;
  }

  /**
   * Setter ownerId
   * @param {number} value
   */
  public set ownerId(value: number) {
    this._ownerId = value;
  }

  /**
   * Getter internalId
   * @return {number}
   */
  public get internalId(): number | null {
    return this._internalId ?? null;
  }

  /**
   * Setter internalId
   * @param {number} value
   */
  public set internalId(value: number) {
    this._internalId = value;
  }

  /**
   * Getter apiKey
   * @return {string}
   */
  public get apiKey(): string {
    return this._apiKey ?? "";
  }

  /**
   * Setter apiKey
   * @param {string} value
   */
  public set apiKey(value: string) {
    this._apiKey = value;
  }

  /**
   * Getter name
   * @return {string}
   */
  public get name(): string {
    return this._name ?? "";
  }

  /**
   * Setter name
   * @param {string} value
   */
  public set name(value: string) {
    this._name = value;
  }

  /**
   * Getter status
   * @return {string}
   */
  public get status(): string | null {
    return this._status ?? null;
  }

  /**
   * Setter status
   * @param {string} value
   */
  public set status(value: "connected" | "disconnected") {
    this._status = value;
  }

  /**
   * Getter googleTokens
   * @return {string}
   */
  public get googleTokens(): GoogleTokenProps | null {
    return JSON.parse(this._googleTokens) ?? null;
  }

  /**
   * Setter googleTokens
   * @param {string} value
   */
  public set googleTokens(value: string) {
    this._googleTokens = value;
  }
  /**
   * Getter automaticallySaveContactInCrm
   * @return {boolean}
   */
  public get automaticallySaveContactInCrm(): boolean {
    return this._automaticallySaveContactInCrm ?? false;
  }

  /**
   * Setter automaticallySaveContactInCrm
   * @param {boolean} value
   */
  public set automaticallySaveContactInCrm(value: boolean) {
    this._automaticallySaveContactInCrm = value;
  }
}
