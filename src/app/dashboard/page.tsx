import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/(auth)/auth/[...nextauth]/options";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/signin");
  }

  // Redirect to role-specific overview pages
  switch (session.user.role) {
    case "admin":
      redirect("/dashboard/overview");
    case "doctor":
      redirect("/dashboard/profile");
    case "user":
      redirect("/dashboard/profile");
    default:
      redirect("/signin");
  }
}
