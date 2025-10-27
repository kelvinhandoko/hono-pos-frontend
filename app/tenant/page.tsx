import { TenantList } from "@/components/feature/tenant/TenantList";
import { getPaginatedTenantQueryOptions } from "@/api/tenant/getPaginatedTenant";
import { getQueryClient } from "@/lib/react-query";
import { HydrateClient } from "@/lib/hydrate-client";

export default async function TenantPage() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(
    getPaginatedTenantQueryOptions({ page: 1, limit: 10 }),
  );

  return (
    <HydrateClient>
      <div className="container mx-auto py-6">
        <TenantList />
      </div>
    </HydrateClient>
  );
}
