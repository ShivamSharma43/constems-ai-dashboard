import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";

interface ColumnToggleProps {
  headers: string[];
  visible: Record<string, boolean>;
  onToggle: (col: string) => void;
}

const ColumnToggle = ({ headers, visible, onToggle }: ColumnToggleProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="w-full gap-2 text-black sm:w-auto">
          <Eye className="w-4 h-4" /> Columns
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 max-h-64 overflow-y-auto p-3" align="end" sideOffset={8}>
        <p className="text-xs font-semibold text-muted-foreground mb-2">Toggle Columns</p>
        {headers.map((h) => (
          <label key={h} className="flex items-center gap-2 py-1 cursor-pointer text-sm text-foreground hover:text-primary">
            <Checkbox checked={visible[h] !== false} onCheckedChange={() => onToggle(h)} />
            <span className="truncate">{h}</span>
          </label>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default ColumnToggle;
