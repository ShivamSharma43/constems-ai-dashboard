import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface FiltersProps {
  headers: string[];
  data: Record<string, string>[];
  filters: Record<string, string>;
  onFilterChange: (col: string, value: string) => void;
  onClearAll: () => void;
}

const Filters = ({ headers, data, filters, onFilterChange, onClearAll }: FiltersProps) => {
  const columnMeta = useMemo(() => {
    return headers.map((h) => {
      const values = data.map((r) => r[h]).filter(Boolean);
      const unique = [...new Set(values)];
      const isNumeric = values.length > 0 && values.every((v) => !isNaN(Number(v)));
      const isDropdown = !isNumeric && unique.length <= 20 && unique.length > 0;
      return { header: h, isNumeric, isDropdown, unique };
    });
  }, [headers, data]);

  const hasFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-medium text-white font-bold text-foreground">Column Filters</p>
        {hasFilters && (
          <Button variant="ghost" size="sm" className="w-fit gap-1 text-xs text-destructive" onClick={onClearAll}>
            <X className="w-3 h-3" /> Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {columnMeta.map(({ header, isDropdown, unique }) => (
          <div key={header}>
            <label className="text-xs text-muted-foreground mb-1 block truncate">{header}</label>
            {isDropdown ? (
              <Select value={filters[header] || ""} onValueChange={(v) => onFilterChange(header, v === "__all__" ? "" : v)}>
                <SelectTrigger className="h-9 bg-white text-sm text-black">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All</SelectItem>
                  {unique.map((u) => (
                    <SelectItem key={u} value={u}>{u}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                className="h-9 bg-white text-sm text-black placeholder:text-gray-500"
                placeholder={`Filter ${header}...`}
                value={filters[header] || ""}
                onChange={(e) => onFilterChange(header, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Filters;
