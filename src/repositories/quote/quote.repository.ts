import { CreateQuoteDto } from "../../dto/create-quote.dto.js";
import { QuoteResponseDto } from "../../dto/quote-response.dto.js";
import { OrderResponseDto } from "../../dto/order-response.dto.js";
import { Quote } from "../../entities/quote.entity.js";

export abstract class QuoteRepository {
  abstract create(data: CreateQuoteDto, userId: number): Promise<Quote["id"]>;
  abstract list(): Promise<QuoteResponseDto[]>;
  abstract findFullById(
    projectPermissions: number[],
    quoteId?: number,
  ): Promise<OrderResponseDto[]>;
  abstract findById(quoteId: number): Promise<QuoteResponseDto>;
  abstract update(
    quoteId: number,
    data: CreateQuoteDto,
    userId: number
  ): Promise<Quote["id"]>;
  abstract delete(quoteId: number, userId: number): Promise<void>;
}
