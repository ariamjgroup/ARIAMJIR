"use client";

import CategoryForm from "@/components/admin/CategoryForm";

export default function NewCategoryPage() {
  return (
    <main className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          افزودن دسته‌بندی
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          اطلاعات دسته‌بندی را تکمیل کنید.
        </p>
      </div>

      <CategoryForm />

    </main>
  );
}