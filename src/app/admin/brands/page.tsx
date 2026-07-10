"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandTable from "@/components/admin/BrandTable";

type Brand = {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  sortOrder: number;
  active: boolean;
};

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function loadBrands() {
    setLoading(true);

    const res = await fetch("/api/admin/brands");
    const data = await res.json();

    setBrands(data);
    setLoading(false);
  }

  useEffect(() => {
    loadBrands();
  }, []);

  async function deleteBrand(id: string) {
    if (!confirm("آیا برند حذف شود؟")) return;

    await fetch(`/api/admin/brands/${id}`, {
      method: "DELETE",
    });

    loadBrands();
  }

  const filtered = brands.filter((brand) => {
    return (
      brand.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      brand.slug
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  return (
    <main className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            مدیریت برندها
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            مدیریت برندهای ماشین‌آلات و قطعات
          </p>
        </div>

        <Link
          href="/admin/brands/new"
          className="rounded-lg bg-orange-500 px-5 py-3 text-white"
        >
          افزودن برند
        </Link>

      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="جستجوی برند..."
        className="w-full rounded-lg border p-3"
      />

      {loading ? (

        <div className="rounded-xl border bg-white p-12 text-center">
          در حال بارگذاری...
        </div>

      ) : (

        <BrandTable
          brands={filtered}
          onDelete={deleteBrand}
        />

      )}

    </main>
  );
}