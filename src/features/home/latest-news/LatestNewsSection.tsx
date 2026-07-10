import SectionTitle from "@/components/ui/SectionTitle";
import LatestNewsSlider from "./components/LatestNewsSlider";

export default function LatestNewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="آخرین اخبار"
        subtitle="اخبار ماشین‌آلات"
      />

      <div className="mt-12">
        <LatestNewsSlider />
      </div>

    </section>
  );
}