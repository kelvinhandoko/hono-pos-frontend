import { cookies } from "next/headers";

import Navbar from "@/components/base/navbar";
import { AppSidebar } from "@/components/base/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />

      <main className="flex-1">
        <Navbar />
        <section className="p-2">{children}</section>
      </main>
    </SidebarProvider>
  );
}
