"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CategoryTable from "@/components/admin/CategoryTable";

type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  sortOrder: number;
  active: boolean;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function loadCategories() {
    setLoading(true);

    const res = await fetch("/api/admin/categories");
    const data = await res.json();

    setCategories(data);
    setLoading(false);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function deleteCategory(id: string) {
    if (!confirm("آیا حذف شود؟")) return;

    await fetch(`/api/admin/categories/${id}`, {
      method: "DELETE",
    });

    loadCategories();
  }

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            مدیریت دسته‌بندی‌ها
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            مدیریت دسته‌بندی محصولات
          </p>
        </div>

        <Link
          href="/admin/categories/new"
          className="rounded-lg bg-orange-500 px-5 py-3 text-white"
        >
          افزودن دسته‌بندی
        </Link>

      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="جستجو..."
        className="w-full rounded-lg border p-3"
      />

      {loading ? (
        <div className="rounded-xl border bg-white p-12 text-center">
          در حال بارگذاری...
        </div>
      ) : (
        <CategoryTable
          categories={filtered}
          onDelete={deleteCategory}
        />
      )}

    </main>
  );
}