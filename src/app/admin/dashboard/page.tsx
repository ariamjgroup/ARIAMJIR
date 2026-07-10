export default function DashboardPage() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-zinc-800">
        داشبورد مدیریت
      </h1>

      <p className="mt-4 text-zinc-600">
        پنل مدیریت گروه صنعتی آریا ماشین جم
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl bg-white border p-6 shadow">
          <h2 className="text-sm text-zinc-500">ماشین‌آلات</h2>
          <p className="mt-3 text-3xl font-bold">128</p>
        </div>

        <div className="rounded-xl bg-white border p-6 shadow">
          <h2 className="text-sm text-zinc-500">خدمات</h2>
          <p className="mt-3 text-3xl font-bold">16</p>
        </div>

        <div className="rounded-xl bg-white border p-6 shadow">
          <h2 className="text-sm text-zinc-500">اخبار</h2>
          <p className="mt-3 text-3xl font-bold">42</p>
        </div>

        <div className="rounded-xl bg-white border p-6 shadow">
          <h2 className="text-sm text-zinc-500">کاربران</h2>
          <p className="mt-3 text-3xl font-bold">875</p>
        </div>

      </div>

    </div>
  );
}