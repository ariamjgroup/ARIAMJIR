export default function HeroStats() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
      <div className="text-center rounded-xl border p-6">
        <h3 className="text-3xl font-bold text-orange-500">20+</h3>
        <p className="mt-2 text-sm text-gray-500">سال تجربه</p>
      </div>

      <div className="text-center rounded-xl border p-6">
        <h3 className="text-3xl font-bold text-orange-500">500+</h3>
        <p className="mt-2 text-sm text-gray-500">دستگاه فروخته شده</p>
      </div>

      <div className="text-center rounded-xl border p-6">
        <h3 className="text-3xl font-bold text-orange-500">70K+</h3>
        <p className="mt-2 text-sm text-gray-500">دنبال‌کننده</p>
      </div>

      <div className="text-center rounded-xl border p-6">
        <h3 className="text-3xl font-bold text-orange-500">24/7</h3>
        <p className="mt-2 text-sm text-gray-500">پشتیبانی</p>
      </div>
    </section>
  );
}