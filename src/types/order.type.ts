import { OrderItemParams } from "./orderItem.type.js";

export type OrderParams = {
  id?: number;
  projectId: number;
  priorityId: number;
  status?: number;
  date: string;
  processNumber: string;
  observation?: string;
  createdAt?: string;
  items?: OrderItemParams[];
};
