import { SignalHigh, SignalLow, SignalMedium } from "lucide-react";

interface ServerCardProps {
  name: string;
  flag: string;
  speed: "fast" | "medium" | "slow";
  premium?: boolean;
  selected?: boolean;
  latency?: number;
  onClick: () => void;
}

const speedConfig = {
  fast: { icon: SignalHigh, label: "Rápido", color: "text-accent" },
  medium: { icon: SignalMedium, label: "Médio", color: "text-primary" },
  slow: { icon: SignalLow, label: "Lento", color: "text-muted-foreground" },
};

export function ServerCard({ name, flag, speed, premium, selected, latency, onClick }: ServerCardProps) {
  const { icon: SpeedIcon, label, color } = speedConfig[speed];

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200
        ${selected
          ? "border-primary bg-primary/10 glow-primary"
          : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
        }
      `}
    >
      <span className="text-3xl flex-shrink-0">{flag}</span>
      <div className="flex-1 text-left">
        <div className="flex items-center gap-2">
          <span className="font-heading font-semibold text-foreground">{name}</span>
          {premium && (
            <span className="text-[10px] font-semibold bg-accent/20 text-accent px-1.5 py-0.5 rounded">PRO</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1 text-xs ${color}`}>
            <SpeedIcon className="h-3 w-3" />
            <span>{label}</span>
          </div>
          {latency !== undefined && (
            <span className="text-xs text-muted-foreground">{latency}ms</span>
          )}
        </div>
      </div>
    </button>
  );
}
