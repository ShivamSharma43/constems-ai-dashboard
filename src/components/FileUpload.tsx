import { useCallback, useRef, useState } from "react";
import Papa from "papaparse";
import { Upload, FileText, AlertCircle } from "lucide-react";

interface FileUploadProps {
  onDataParsed: (data: Record<string, string>[], headers: string[]) => void;
}

const FileUpload = ({ onDataParsed }: FileUploadProps) => {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    setError(null);
    if (!file.name.endsWith(".csv")) {
      setError("Please upload a valid .csv file.");
      return;
    }
    if (file.size === 0) {
      setError("The file is empty.");
      return;
    }
    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          setError(`Parse error: ${results.errors[0].message}`);
          return;
        }
        const data = results.data as Record<string, string>[];
        if (data.length === 0) {
          setError("No data rows found in the CSV file.");
          return;
        }
        const headers = results.meta.fields || Object.keys(data[0]);
        onDataParsed(data, headers);
      },
      error: (err) => setError(`Failed to parse file: ${err.message}`),
    });
  }, [onDataParsed]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div
        className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all sm:p-10 lg:p-12 ${
          dragOver ? "border-primary bg-primary/5" : "border-border hover:border-black hover:bg-black/30"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="mx-auto mb-4 h-10 w-10 text-primary sm:h-12 sm:w-12" />
        <p className="mb-1 text-base font-semibold text-white sm:text-lg">
          Drag & drop your CSV file here
        </p>
        <p className="text-sm text-white/80">or click to browse</p>
        {fileName && (
          <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-left text-sm text-primary">
            <FileText className="w-4 h-4" />
            <span className="truncate">{fileName}</span>
          </div>
        )}
        {error && (
          <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg bg-destructive/10 px-4 py-2 text-left text-sm text-destructive">
            <AlertCircle className="w-4 h-4" />
            <span className="truncate">{error}</span>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
          }}
        />
      </div>
    </div>
  );
};

export default FileUpload;
