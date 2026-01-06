import { FileUploadResponseDto } from "./file-upload-response.dto.js";
import { PurchaseOrderItemResponseDto } from "./purchase-order-item-response.dto.js";

export class PurchaseOrderResponseDto {
  id: number;
  orderId: number;
  supplierId: number;
  totalPrice: number;
  createdBy: number;
  createdAt: string;
  items?: PurchaseOrderItemResponseDto[];
  files?: FileUploadResponseDto[]
}
