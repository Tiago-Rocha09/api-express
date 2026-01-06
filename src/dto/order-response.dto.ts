import { CommentResponseDto } from "./comment-response.dto.js";
import { OrderHistoryDto } from "./order-history.dto.js";
import { OrderItemDto } from "./order-item.dto.js";
import { ProposalResponseDto } from "./proposal-response.dto.js";

export class OrderResponseDto {
  id: number;
  projectId: number;
  projectName: string;
  date: string;
  processNumber: string;
  observation: string;
  createdAt: string;
  statusId: number;
  statusName: number;
  priorityId: number;
  priorityName: number;
  items?: OrderItemDto[];
  proposals?: ProposalResponseDto[];
  history?: OrderHistoryDto[];
  comments?: CommentResponseDto[];
}
