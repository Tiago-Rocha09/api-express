export class PaginatedResponseDto<T> {
  items: T[];
  totalItems: number;
  lastPage: number;
}
