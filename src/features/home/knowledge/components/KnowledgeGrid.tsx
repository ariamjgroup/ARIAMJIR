"use client";

import KnowledgeCard from "./KnowledgeCard";
import useKnowledge from "../hooks/useKnowledge";

export default function KnowledgeGrid() {
  const { knowledge } = useKnowledge();

  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {knowledge.map((item) => (
        <KnowledgeCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}