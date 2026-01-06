import { Knex } from "knex";
import { FileUpload } from "../../entities/fileUpload.entity.js";
import { FileUploadResponseDto } from "../../dto/file-upload-response.dto.js";
import { FileUploadRepository } from "./fileUpload.repository.js";

export class FileUploadRepositoryKnex implements FileUploadRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    fileUpload: FileUpload,
    connection: Knex.Transaction
  ): Promise<FileUpload> {
    const trx = connection ? connection : await this.connection.transaction();

    try {

      const result = await trx("arquivos").insert(
        fileUpload.toInsertQuery()
      );

      fileUpload.id = result[0];

      if (connection) {
        return fileUpload;
      }
      await trx.commit();
      return fileUpload;
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByRelatedRegisterId(
    relatedRegisterId: number,
    type: string
  ): Promise<FileUploadResponseDto[]> {
    try {
      const results = await this.connection("arquivos")
        .select({
          id: "arquivos.id",
          name: "arquivos.nome",
          relatedRegisterId: "arquivos.id_registro_relacionado",
          type: "arquivos.tipo",
          observation: "arquivos.observacao",
        })
        .where("arquivos.id_registro_relacionado", relatedRegisterId)
        .where("arquivos.tipo", type)
        .whereNull("arquivos.deletado_em");

      return results.map((item) => new FileUpload(item).toJson());
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
