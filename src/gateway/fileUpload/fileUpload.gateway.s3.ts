import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { FileUploadGateway } from "./fileUpload.gateway.js";
import { createReadStream, unlink } from "fs";
import { GeneralError } from "../../errors/general.error.js";
import { promisify } from "util";

const unlinkAsync = promisify(unlink);
export class FileUploadS3Gateway implements FileUploadGateway {
  private s3Cliente: S3Client;
  constructor(s3Cliente: S3Client) {
    this.s3Cliente = s3Cliente;
  }

  async create(file: Express.Multer.File, fileName: string): Promise<boolean> {
    const fileStream = createReadStream(file.path);

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET,
      Key: fileName,
      Body: fileStream,
      ContentType: file.mimetype,
    });

    try {
      const response = await this.s3Cliente.send(command);
      
      await unlinkAsync(file.path);
      return true;
    } catch (err) {
      console.error(err);
      throw new GeneralError("Não foi possível salvar os arquivos da proposta");
    }
  }
}
