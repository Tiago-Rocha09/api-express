import { Knex } from "knex";
import { CommentResponseDto } from "../../dto/comment-response.dto.js";
import { Comment } from "../../entities/comment.entity.js";

export abstract class CommentRepository {
  abstract create(
    data: Comment,
    connection?: Knex.Transaction
  ): Promise<Comment>;
  abstract listByRelatedRegisterId(
    relatedRegisterId: number,
    type: string
  ): Promise<CommentResponseDto[]>;
}
