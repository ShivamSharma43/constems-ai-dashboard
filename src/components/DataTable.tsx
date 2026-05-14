import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export type SortDirection = "asc" | "desc" | null;

interface DataTableProps {
  data: Record<string, string>[];
  headers: string[];
  visibleColumns: Record<string, boolean>;
  sortCol: string | null;
  sortDir: SortDirection;
  onSort: (col: string) => void;
  globalSearch: string;
}

const highlightMatch = (text: string, search: string) => {
  if (!search) return text;
  const idx = text.toLowerCase().indexOf(search.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-accent/30 text-foreground rounded px-0.5">{text.slice(idx, idx + search.length)}</mark>
      {text.slice(idx + search.length)}
    </>
  );
};

const DataTable = ({ data, headers, visibleColumns, sortCol, sortDir, onSort, globalSearch }: DataTableProps) => {
  const cols = headers.filter((h) => visibleColumns[h] !== false);

  const SortIcon = ({ col }: { col: string }) => {
    if (sortCol !== col) return <ArrowUpDown className="w-3 h-3 text-muted-foreground" />;
    return sortDir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="max-h-[120vh] overflow-x-auto">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-primary">
            <TableRow className="hover:bg-primary">
              {cols.map((h) => (
                <TableHead
                  key={h}
                  className="cursor-pointer select-none whitespace-nowrap px-3 py-3 text-xs font-semibold text-primary-foreground sm:px-4"
                  onClick={() => onSort(h)}
                >
                  <span className="inline-flex items-center gap-1">
                    {h} <SortIcon col={h} />
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={cols.length} className="py-12 text-center text-black">
                  No matching rows found.
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, i) => (
                <TableRow
                  key={i}
                  className={i % 2 === 0 ? "bg-card hover:bg-muted/85" : "bg-muted/50 hover:bg-muted/40"}
                >
                  {cols.map((h) => (
                    <TableCell key={h} className="whitespace-nowrap px-3 py-3 text-xs text-black sm:px-4 sm:text-sm">
                      {highlightMatch(row[h] ?? "", globalSearch)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DataTable;
