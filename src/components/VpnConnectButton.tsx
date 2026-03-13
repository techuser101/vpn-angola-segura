import { Shield, ShieldCheck, Power } from "lucide-react";

interface VpnConnectButtonProps {
  connected: boolean;
  connecting: boolean;
  onToggle: () => void;
}

export function VpnConnectButton({ connected, connecting, onToggle }: VpnConnectButtonProps) {
  return (
    <button
      onClick={onToggle}
      disabled={connecting}
      className={`
        relative w-40 h-40 rounded-full border-4 transition-all duration-500
        flex flex-col items-center justify-center gap-2
        ${connected
          ? "border-accent bg-accent/10 animate-pulse-glow"
          : "border-primary bg-primary/10 glow-primary hover:bg-primary/20"
        }
        ${connecting ? "opacity-70 cursor-wait" : "cursor-pointer"}
      `}
    >
      {connected ? (
        <ShieldCheck className="h-12 w-12 text-accent" />
      ) : (
        <Power className="h-12 w-12 text-primary" />
      )}
      <span className="text-xs font-heading font-semibold text-foreground">
        {connecting ? "A conectar..." : connected ? "DESCONECTAR" : "CONECTAR VPN"}
      </span>
    </button>
  );
}
