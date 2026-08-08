import Link from "next/link";
import LogoutButton from "../../components/LogoutButton";
import type { UserRole } from "../../../db/types";

export default function AdminHeader({ email, role }: { email: string; role: UserRole }) {
  return <header className="adminHeader"><a href="/admin" className="adminBrand"><span>The Curated Pin</span><b>{role}</b></a><nav><a href="/admin">Dashboard</a><Link href="/admin/articles/new">New article</Link>{role === "admin" && <Link href="/admin/users">Roles</Link>}<a href="/" target="_blank">View site ↗</a></nav><div className="adminAccount"><span>{email}</span><LogoutButton/></div></header>;
}
