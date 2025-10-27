import { axiosInstance } from "@/lib/axios";
import { QueryConfig } from "@/lib/react-query";
import {
  GetPaginatedTenantParams,
  PaginatedTenantResponse,
} from "@/types/tenant";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const getPaginatedTenant = async (
  params: GetPaginatedTenantParams = {},
) => {
  const response = await axiosInstance.get<PaginatedTenantResponse>("/tenant", {
    params,
  });

  return response.data;
};

export const getPaginatedTenantQueryKey = (
  params: GetPaginatedTenantParams = {},
) => ["tenant", "paginated", params];

export const getPaginatedTenantQueryOptions = (
  params: GetPaginatedTenantParams = {},
) => {
  return queryOptions({
    queryKey: getPaginatedTenantQueryKey(params),
    queryFn: () => getPaginatedTenant(params),
  });
};

type UseGetPaginatedTenantParams = {
  params?: GetPaginatedTenantParams;
  queryConfig?: QueryConfig<typeof getPaginatedTenantQueryOptions>;
};

export const useGetPaginatedTenant = ({
  params = {},
  queryConfig,
}: UseGetPaginatedTenantParams = {}) => {
  return useQuery({
    ...getPaginatedTenantQueryOptions(params),
    ...queryConfig,
  });
};
