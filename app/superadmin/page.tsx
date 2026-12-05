import { redirect } from "next/navigation";

export default function SuperadminRedirectPage() {
  redirect("/super-admin/dashboard");
}
