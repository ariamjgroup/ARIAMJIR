"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type HeroFormData = {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  image: string;
};

export default function HeroForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<HeroFormData>({
    title: "",
    subtitle: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });

  function change(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/admin/hero", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      router.push("/admin/hero");
      router.refresh();
    } catch (err) {
      alert("خطا در ذخیره اطلاعات");
    }

    setLoading(false);
  }
  return (
    <form
      onSubmit={submit}
      className="space-y-6 rounded-2xl bg-white p-8 shadow-xl"
    >
      <div>
        <label className="mb-2 block font-bold">
          عنوان
        </label>

        <input
          name="title"
          value={form.title}
          onChange={change}
          className="w-full rounded-xl border px-4 py-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-bold">
          زیر عنوان
        </label>

        <textarea
          name="subtitle"
          value={form.subtitle}
          onChange={change}
          rows={4}
          className="w-full rounded-xl border px-4 py-3"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block font-bold">
            متن دکمه
          </label>

          <input
            name="buttonText"
            value={form.buttonText}
            onChange={change}
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-bold">
            لینک دکمه
          </label>

          <input
            name="buttonLink"
            value={form.buttonLink}
            onChange={change}
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block font-bold">
          آدرس تصویر
        </label>

        <input
          name="image"
          value={form.image}
          onChange={change}
          placeholder="/uploads/hero.jpg"
          className="w-full rounded-xl border px-4 py-3"
        />
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-orange-500 py-4 font-bold text-white hover:bg-orange-600 disabled:opacity-50"
      >
        {loading ? "در حال ذخیره..." : "ذخیره اسلاید"}
      </button>
    </form>
  );
}