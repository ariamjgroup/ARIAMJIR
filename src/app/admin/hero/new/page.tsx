import HeroForm from "@/components/admin/HeroForm";

export default function NewHeroPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        افزودن اسلاید جدید
      </h1>

      <HeroForm />

    </div>
  );
}