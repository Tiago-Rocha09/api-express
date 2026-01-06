import { QuoteItem } from "../../entities/quoteItem.entity.js";
import { QuoteItemDto } from "../../dto/quote-item.dto.js";
import { Knex } from "knex";

export abstract class QuoteItemRepository {
  abstract create(
    orderItemId: number,
    quoteId: number,
    connection: Knex.Transaction
  ): Promise<QuoteItem>;
  abstract listByOrderIds(orderIds: number[]): Promise<QuoteItemDto[]>;
  abstract listByQuoteId(quoteId: number): Promise<QuoteItemDto[]>;
  abstract bulkDelete(
    orderItemIds: number[],
    quoteId: number,
    trx: Knex.Transaction,
    userId: number
  ): Promise<void>;
}
