import { StatCard } from "./StatCard";
import type { IssueSummary } from "../types/issue.types";

type IssueSummaryGridProps = {
  summary: IssueSummary;
};

export function IssueSummaryGrid({ summary }: IssueSummaryGridProps) {
  const cards = [
    { label: "Total Issues", value: summary.total },
    { label: "Open", value: summary.open },
    { label: "Closed", value: summary.closed },
    { label: "High Priority", value: summary.high },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} label={card.label} value={card.value} />
      ))}
    </div>
  );
}