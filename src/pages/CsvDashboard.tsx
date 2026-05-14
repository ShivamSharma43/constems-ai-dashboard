import { useState, useMemo, useCallback } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FileUpload from "@/components/FileUpload";
import SummaryStats from "@/components/SummaryStats";
import Filters from "@/components/Filters";
import ColumnToggle from "@/components/ColumnToggle";
import ExportButton from "@/components/ExportButton";
import DataTable, { type SortDirection } from "@/components/DataTable";
import TablePagination from "@/components/TablePagination";

const CsvDashboard = () => {
  const [rawData, setRawData] = useState<Record<string, string>[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [visibleCols, setVisibleCols] = useState<Record<string, boolean>>({});
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(15);

  const handleDataParsed = useCallback((data: Record<string, string>[], h: string[]) => {
    setRawData(data);
    setHeaders(h);
    setFilters({});
    setVisibleCols(Object.fromEntries(h.map((c) => [c, true])));
    setSortCol(null);
    setSortDir(null);
    setPage(1);
    setGlobalSearch("");
  }, []);

  const filteredData = useMemo(() => {
    let d = rawData;

    // column filters
    Object.entries(filters).forEach(([col, val]) => {
      if (!val) return;
      d = d.filter((row) => {
        const cell = (row[col] ?? "").toLowerCase();
        return cell.includes(val.toLowerCase());
      });
    });

    // global search
    if (globalSearch) {
      const q = globalSearch.toLowerCase();
      d = d.filter((row) => headers.some((h) => (row[h] ?? "").toLowerCase().includes(q)));
    }

    return d;
  }, [rawData, filters, globalSearch, headers]);

  const sortedData = useMemo(() => {
    if (!sortCol || !sortDir) return filteredData;
    return [...filteredData].sort((a, b) => {
      const va = a[sortCol] ?? "";
      const vb = b[sortCol] ?? "";
      const na = Number(va);
      const nb = Number(vb);
      if (!isNaN(na) && !isNaN(nb)) return sortDir === "asc" ? na - nb : nb - na;
      return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
    });
  }, [filteredData, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / rowsPerPage));
  const paginatedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSort = (col: string) => {
    if (sortCol !== col) { setSortCol(col); setSortDir("asc"); }
    else if (sortDir === "asc") setSortDir("desc");
    else { setSortCol(null); setSortDir(null); }
  };

  const handleFilterChange = (col: string, val: string) => {
    setFilters((f) => ({ ...f, [col]: val }));
    setPage(1);
  };

  const hasData = rawData.length > 0;

  return (
    <div className="min-h-screen bg-[#04244F]">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-5 px-4 pb-10 pt-24 text-white sm:space-y-6 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="mb-2 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">CSV Dashboard</h1>
          <p className="mt-1 text-sm text-white/80">Upload, explore, filter and export your CSV data</p>
        </div>

        <FileUpload onDataParsed={handleDataParsed} />

        {hasData && (
          <>
            <SummaryStats totalRows={rawData.length} filteredRows={sortedData.length} totalColumns={headers.length} />

            {/* Toolbar */}
            <div className="flex flex-col items-stretch justify-between gap-3 lg:flex-row lg:items-center">
              <div className="relative w-full lg:max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  className="pl-9 h-9 bg-white text-sm !text-black caret-black placeholder:text-gray-500"
                  placeholder="Search across all columns..."
                  value={globalSearch}
                  onChange={(e) => { setGlobalSearch(e.target.value); setPage(1); }}
                />
              </div>
              <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap lg:w-auto lg:justify-end">
                <ColumnToggle headers={headers} visible={visibleCols} onToggle={(c) => setVisibleCols((v) => ({ ...v, [c]: v[c] === false ? true : false }))} />
                <ExportButton data={sortedData} headers={headers.filter((h) => visibleCols[h] !== false)} />
              </div>
            </div>

            <Filters
              headers={headers}
              data={rawData}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={() => { setFilters({}); setPage(1); }}
            />

            <DataTable
              data={paginatedData}
              headers={headers}
              visibleColumns={visibleCols}
              sortCol={sortCol}
              sortDir={sortDir}
              onSort={handleSort}
              globalSearch={globalSearch}
            />

            <TablePagination
              currentPage={page}
              totalPages={totalPages}
              rowsPerPage={rowsPerPage}
              onPageChange={setPage}
              onRowsPerPageChange={(n) => { setRowsPerPage(n); setPage(1); }}
            />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CsvDashboard;
