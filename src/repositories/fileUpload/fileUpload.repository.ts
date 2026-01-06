import { Knex } from "knex";
import { FileUploadResponseDto } from "../../dto/file-upload-response.dto.js";
import { FileUpload } from "../../entities/fileUpload.entity.js";

export abstract class FileUploadRepository {
  abstract create(
    data: FileUpload,
    connection?: Knex.Transaction
  ): Promise<FileUpload>;
  abstract listByRelatedRegisterId(
    relatedRegisterId: number,
    type: string
  ): Promise<FileUploadResponseDto[]>;
}
