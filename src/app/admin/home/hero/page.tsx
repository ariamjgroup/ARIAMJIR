export default function HeroPage() {
  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold text-zinc-800">
          مدیریت هیرو و اسلایدر
        </h1>

        <p className="mt-2 text-zinc-500">
          از این قسمت اسلایدر صفحه اصلی مدیریت می‌شود.
        </p>

      </div>

      <div className="rounded-2xl bg-white border border-zinc-200 shadow-sm p-8">

        <div className="grid gap-6">

          <div>

            <label className="block mb-2 font-medium">
              عنوان اصلی
            </label>

            <input
              className="w-full rounded-xl border border-zinc-300 px-4 py-3"
              placeholder="عنوان اصلی"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              زیر عنوان
            </label>

            <textarea
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 h-40"
              placeholder="متن معرفی"
            />

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="block mb-2 font-medium">
                متن دکمه
              </label>

              <input
                className="w-full rounded-xl border border-zinc-300 px-4 py-3"
                placeholder="مثلاً مشاهده محصولات"
              />

            </div>

            <div>

              <label className="block mb-2 font-medium">
                لینک دکمه
              </label>

              <input
                className="w-full rounded-xl border border-zinc-300 px-4 py-3"
                placeholder="/machines"
              />

            </div>

          </div>

          <div>

            <label className="block mb-2 font-medium">
              تصویر
            </label>

            <input
              type="file"
              className="w-full rounded-xl border border-zinc-300 px-4 py-3"
            />

          </div>

          <button
            className="rounded-xl bg-orange-500 px-8 py-3 font-bold text-white hover:bg-orange-600"
          >
            ذخیره اطلاعات
          </button>

        </div>

      </div>

    </div>
  );
}