import SectionTitle from "@/components/ui/SectionTitle";
import KnowledgeGrid from "./components/KnowledgeGrid";

export default function KnowledgeSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="مرکز دانش ARIA MJ"
        subtitle="مقالات آموزشی"
      />

      <div className="mt-12">
        <KnowledgeGrid />
      </div>

    </section>
  );
}