import { FileUploadResponseDto } from "./file-upload-response.dto.js";
import { ProposalItemDto } from "./proposal-item.dto.js";

export class ProposalResponseDto {
  id: number;
  orderId: number;
  supplierId: number;
  totalPrice: number;
  paymentConditionId: number;
  createdAt: string;
  supplierName: string;
  quoteId?: number;
  items?: ProposalItemDto[];
  files?: FileUploadResponseDto[];
}
