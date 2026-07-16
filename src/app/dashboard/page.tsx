import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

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
