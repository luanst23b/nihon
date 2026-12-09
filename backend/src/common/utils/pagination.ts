export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
}

export function parsePagination(
  rawPage?: string | number,
  rawLimit?: string | number,
  maxLimit = 100,
): PaginationParams {
  const page = Math.max(1, Number(rawPage) || 1);
  const limit = Math.min(maxLimit, Math.max(1, Number(rawLimit) || 20));
  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

export function buildPaginationMeta(
  page: number,
  limit: number,
  total: number,
) {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}
