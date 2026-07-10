"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Hero {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  image: string;
  sortOrder: number;
  active: boolean;
}

export default function HeroPage() {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadHeroes() {
    try {
      const res = await fetch("/api/admin/hero", {
        cache: "no-store",
      });

      const data = await res.json();

      setHeroes(data);
    } catch (e) {
      console.error(e);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadHeroes();
  }, []);

  async function removeHero(id: string) {
    if (!confirm("حذف شود؟")) return;

    await fetch(`/api/admin/hero/${id}`, {
      method: "DELETE",
    });

    loadHeroes();
  }

  return (
    <div className="p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            مدیریت اسلایدر
          </h1>

          <p className="mt-2 text-zinc-500">
            مدیریت Hero صفحه اصلی
          </p>

        </div>

        <Link
          href="/admin/hero/new"
          className="rounded-xl bg-orange-500 px-5 py-3 font-bold text-white"
        >
          افزودن اسلاید
        </Link>

      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow">

        <table className="w-full">

          <thead className="bg-zinc-100">

            <tr>

              <th className="p-4 text-right">
                تصویر
              </th>

              <th className="p-4 text-right">
                عنوان
              </th>

              <th className="p-4 text-right">
                ترتیب
              </th>

              <th className="p-4 text-right">
                وضعیت
              </th>

              <th className="p-4 text-right">
                عملیات
              </th>

            </tr>

          </thead>

          <tbody>

            {loading && (
              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center"
                >
                  در حال بارگذاری...
                </td>

              </tr>
            )}

            {!loading &&
              heroes.map((hero) => (
                <tr
                  key={hero.id}
                  className="border-b"
                >

                  <td className="p-4">
  {hero.image ? (
    <img
      src={hero.image}
      className="h-16 w-28 rounded-lg object-cover"
      alt={hero.title}
    />
  ) : (
    <div className="h-16 w-28 rounded-lg bg-gray-200 flex items-center justify-center text-xs text-gray-500">
      بدون تصویر
    </div>
  )}
</td>

                  <td className="p-4">

                    <div className="font-bold">
                      {hero.title}
                    </div>

                    <div className="text-sm text-zinc-500">
                      {hero.subtitle}
                    </div>

                  </td>
                                    <td className="p-4">
                    {hero.sortOrder}
                  </td>

                  <td className="p-4">
                    {hero.active ? (
                      <span className="rounded bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                        فعال
                      </span>
                    ) : (
                      <span className="rounded bg-red-100 px-3 py-1 text-sm font-bold text-red-700">
                        غیرفعال
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">

                      <Link
                        href={`/admin/hero/edit/${hero.id}`}
                        className="rounded-lg bg-orange-500 px-3 py-2 text-sm font-bold text-white hover:bg-orange-600"
                      >
                        ویرایش
                      </Link>

                      <button
                        onClick={() => removeHero(hero.id)}
                        className="rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white hover:bg-red-600"
                      >
                        حذف
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

            {!loading && heroes.length === 0 && (
              <tr>

                <td
                  colSpan={5}
                  className="p-12 text-center text-zinc-500"
                >
                  هنوز اسلایدی ثبت نشده است.
                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}