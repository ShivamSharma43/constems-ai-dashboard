import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Papa from "papaparse";

interface ExportButtonProps {
  data: Record<string, string>[];
  headers: string[];
}

const ExportButton = ({ data, headers }: ExportButtonProps) => {
  const handleExport = () => {
    const csv = Papa.unparse({ fields: headers, data: data.map((row) => headers.map((h) => row[h] ?? "")) });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "filtered_data_constems-ai.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" size="sm" className="w-full gap-2 text-black sm:w-auto" onClick={handleExport}>
      <Download className="w-4 h-4" /> Export CSV
    </Button>
  );
};

export default ExportButton;
