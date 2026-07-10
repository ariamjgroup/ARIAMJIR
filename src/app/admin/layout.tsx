import { redirect } from "next/navigation";
import Link from "next/link";

import {
  LayoutDashboard,
  Megaphone,
  Newspaper,
  BookOpen,
  Wrench,
  Building2,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

import { isAuthenticated } from "@/lib/session";
import { logoutAction } from "@/app/login/logout";

const menu = [
  {
    title: "داشبورد",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "صفحه اصلی",
    href: "/admin/home",
    icon: LayoutDashboard,
  },
  {
    title: "ماشین‌آلات",
    href: "/admin/machines",
    icon: Wrench,
  },
  {
    title: "آگهی‌ها",
    href: "/admin/ads",
    icon: Megaphone,
  },
  {
    title: "اخبار",
    href: "/admin/news",
    icon: Newspaper,
  },
  {
    title: "مرکز دانش",
    href: "/admin/knowledge",
    icon: BookOpen,
  },
  {
    title: "خدمات",
    href: "/admin/services",
    icon: Wrench,
  },
  {
    title: "برندها",
    href: "/admin/brands",
    icon: Building2,
  },
  {
    title: "کاربران",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "تنظیمات",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authenticated = await isAuthenticated();

  if (!authenticated) {
    redirect("/login");
  }
  return (
    <div className="min-h-screen flex bg-zinc-100">

      {/* Sidebar */}

      <aside className="w-72 bg-zinc-900 text-white flex flex-col">

        <div className="p-6 border-b border-zinc-800">

          <h1 className="text-2xl font-bold text-orange-500">
            ARIA MJ
          </h1>

          <p className="text-zinc-400 mt-2">
            پنل مدیریت گروه صنعتی آریا ماشین جم
          </p>

        </div>

        <nav className="flex-1 p-4 space-y-2">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-zinc-800"
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </Link>
            );
          })}

        </nav>

        <div className="border-t border-zinc-800 p-4">

          <form action={logoutAction}>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-gray-900 transition hover:bg-red-700"
            >
              <LogOut size={18} />
              خروج از پنل
            </button>

          </form>

        </div>

      </aside>

      {/* Content */}

      <main className="flex-1">

        <header className="flex items-center justify-between border-b bg-white px-8 py-5">

          <div>

            <h2 className="text-2xl font-bold text-zinc-800">
              پنل مدیریت
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              ARIA MJ Administration Panel
            </p>

          </div>

        </header>

        <section className="p-8">

          {children}

        </section>

      </main>

    </div>
  );
}