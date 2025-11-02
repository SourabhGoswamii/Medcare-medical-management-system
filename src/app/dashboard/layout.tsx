import DashboardLayout from "@/components/ui/layerouts/dashboardlayerout";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/(auth)/auth/[...nextauth]/options";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/signin");
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}