import SectionTitle from "@/components/ui/SectionTitle";
import WhyGrid from "./components/WhyGrid";

export default function WhyUsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="چرا ARIA MJ ؟"
        subtitle="اعتماد، تجربه و کیفیت"
      />

      <div className="mt-12">
        <WhyGrid />
      </div>

    </section>
  );
}