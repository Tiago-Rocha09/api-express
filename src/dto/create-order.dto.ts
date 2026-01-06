import { OrderItemDto } from "./order-item.dto.js";

export class CreateOrderDto {
  projectId: number;
  priorityId: number;
  date: string;
  processNumber: string;
  observation?: string;
  items?: OrderItemDto[];
}
