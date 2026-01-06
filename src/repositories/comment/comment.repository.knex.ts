import { Knex } from "knex";
import { CommentRepository } from "./comment.repository.js";
import { CommentResponseDto } from "../../dto/comment-response.dto.js";
import { Comment } from "../../entities/comment.entity.js";

export class CommentRepositoryKnex implements CommentRepository {
  private connection: Knex;
  constructor(connection: Knex) {
    this.connection = connection;
  }

  async create(
    comment: Comment,
    connection: Knex.Transaction
  ): Promise<Comment> {
    const trx = connection ? connection : await this.connection.transaction();

    try {
      const result = await trx("comentarios").insert(comment.toInsertQuery());

      comment.id = result[0];

      if (connection) {
        return comment;
      }
      await trx.commit();
      return comment;
    } catch (error) {
      console.log(error);

      throw error;
    }
  }

  async listByRelatedRegisterId(
    relatedRegisterId: number,
    type: string
  ): Promise<CommentResponseDto[]> {
    try {
      const results = await this.connection("comentarios")
        .join("usuarios", "usuarios.id", "=", "comentarios.criado_por")
        .select({
          id: "comentarios.id",
          relatedRegisterId: "comentarios.id_registro_relacionado",
          type: "comentarios.tipo",
          comment: "comentarios.comentario",
          createdBy: "comentarios.criado_por",
          createdByName: "usuarios.nome",
          createdAt: "comentarios.criado_em",
        })
        .where("comentarios.id_registro_relacionado", relatedRegisterId)
        .where("comentarios.tipo", type)
        .whereNull("comentarios.deletado_em");

      return results.map((item) => new Comment(item).toResponseJson(item));
    } catch (error) {
      console.log(error);

      return [];
    }
  }
}
