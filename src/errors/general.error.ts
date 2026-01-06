export class GeneralError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "GeneralError";
    this.status = status;
  }
}
