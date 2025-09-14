import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyJwt } from "../lib/jwt";
import SidebarClient from "./_components/SidebarClient";
 import LogoutButton from "./_components/Logout";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;

  if (!token) redirect("/Users/login?m=unauth");

  const payload = await verifyJwt(token);
  if (!payload) redirect("/Users/login?m=expired");

    const initialName = payload?.name ?? null;

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr] bg-gray-50 text-gray-900">
      <aside className="bg-white border-b md:border-b-0 md:border-r p-4">
        <div className="font-bold text-xl mb-6">Admin Panel</div>
        <SidebarClient initialName={initialName} />
        <nav className="space-y-2 h-full flex flex-col  ">
          <a
            href="/admin/products"
            className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-800"
          >
            Products
          </a>
          <a
            href="/Product"
            className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-800"
          >
            Store (public)
          </a>
 
            <LogoutButton />
         </nav>
      </aside>

      <section className="p-6 text-gray-900">{children}</section>
    </div>
  );
}
