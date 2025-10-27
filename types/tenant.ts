export type TenantItem = {
  id: string;
  name: string;
};

export type PaginationMeta = {
  currentPage: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  pageCount: number;
  totalCount: number;
  nextPage: number | null;
  previousPage: number | null;
};

export type PaginatedTenantResponse = {
  message: string;
  success: boolean;
  error: string | null;
  data: TenantItem[];
  meta: PaginationMeta;
};

export type GetPaginatedTenantParams = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: {
    field: string;
    order: "asc" | "desc";
  };
};
