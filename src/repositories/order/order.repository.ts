import { SelectOptionDto } from "../../dto/select-option.dto.js";
import { CreateOrderDto } from "../../dto/create-order.dto.js";
import { OrderResponseDto } from "../../dto/order-response.dto.js";
import { Order } from "../../entities/order.entity.js";
import { UpdateOrderStatusDto } from "../../dto/update-order-status.dto.js";
import { OrderStatusResponseDto } from "../../dto/order-status-response.dto.js";

export abstract class OrderRepository {
  abstract create(data: CreateOrderDto, userId: number): Promise<Order["id"]>;
  abstract list(projectPermissions: number[]): Promise<OrderResponseDto[]>;
  abstract findById(orderId: number): Promise<OrderResponseDto>;
  abstract update(
    orderId: number,
    data: CreateOrderDto,
    userId: number
  ): Promise<Order["id"]>;
  abstract delete(orderId: number, userId: number): Promise<void>;
  abstract selectStatus(): Promise<SelectOptionDto[]>;
  abstract selectPriority(): Promise<SelectOptionDto[]>;
  abstract updateStatus(
    orderId: number,
    data: UpdateOrderStatusDto,
    userId: number
  ): Promise<OrderResponseDto>;
  abstract findStatusById(statusId: number): Promise<OrderStatusResponseDto>;
}
