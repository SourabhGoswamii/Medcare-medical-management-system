import DashboardLayout from "@/components/ui/layerouts/dashboardlayerout";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session) {
    redirect("/signin");
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}