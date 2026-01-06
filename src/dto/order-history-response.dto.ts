export class OrderHistoryResponseDto {
  id: number;
  orderId: number;
  userId: number;
  userName: string;
  type: string;
  description: string;
  proposalId: number;
  supplier: number;
  statusId: number;
  statusDescription: string;
  createdAt: string;
}
