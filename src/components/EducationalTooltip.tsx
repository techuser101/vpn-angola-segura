import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface EducationalTooltipProps {
  term: string;
  explanation: string;
}

export function EducationalTooltip({ term, explanation }: EducationalTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button className="inline-flex items-center justify-center rounded-full w-4 h-4 bg-primary/20 hover:bg-primary/30 transition-colors">
          <Info className="h-3 w-3 text-primary" />
        </button>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">
        <p className="text-xs leading-relaxed">{explanation}</p>
      </TooltipContent>
    </Tooltip>
  );
}
