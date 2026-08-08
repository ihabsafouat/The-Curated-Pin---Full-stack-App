import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function AdminLogin() {
  redirect("/login?returnTo=%2Fadmin");
}
