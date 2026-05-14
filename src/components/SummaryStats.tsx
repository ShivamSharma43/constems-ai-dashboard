import { FileSpreadsheet, Rows3, Filter, Columns3 } from "lucide-react";

interface SummaryStatsProps {
  totalRows: number;
  filteredRows: number;
  totalColumns: number;
}

const SummaryStats = ({ totalRows, filteredRows, totalColumns }: SummaryStatsProps) => {
  const stats = [
    { label: "Total Rows", value: totalRows, icon: Rows3 },
    { label: "Filtered Rows", value: filteredRows, icon: Filter },
    { label: "Columns", value: totalColumns, icon: Columns3 },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
          <div className="rounded-md bg-primary/10 p-2">
            <s.icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xl font-bold text-foreground sm:text-2xl">{s.value.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryStats;
