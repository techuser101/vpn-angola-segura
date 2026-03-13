import { useState, useCallback } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { VpnConnectButton } from "@/components/VpnConnectButton";
import { ServerCard } from "@/components/ServerCard";
import { servers } from "@/data/servers";
import { Shield, ShieldCheck, Lock, Globe, Eye, EyeOff, MapPin, BookOpen } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { EducationalTooltip } from "@/components/EducationalTooltip";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [connectProgress, setConnectProgress] = useState(0);
  const [selectedServer, setSelectedServer] = useState(servers[0]);
  const { user } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  const handleToggle = useCallback(() => {
    if (connected) {
      setConnected(false);
      setConnectProgress(0);
      return;
    }
    setConnecting(true);
    setConnectProgress(20);
    setTimeout(() => setConnectProgress(50), 500);
    setTimeout(() => setConnectProgress(80), 1200);
    setTimeout(() => {
      setConnectProgress(100);
      setConnecting(false);
      setConnected(true);
    }, 2000);
  }, [connected]);

  const simulatedRealIp = "196.28.45.123";
  const simulatedVpnIp = "185.76.142.89";

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Educational banner */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
          <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Simulador Educacional</strong> — Esta aplicação demonstra como funciona uma VPN. Nenhuma conexão VPN real é estabelecida.
          </p>
        </div>

        {/* Status hero */}
        <div className="flex flex-col items-center gap-6 py-6">
          <VpnConnectButton connected={connected} connecting={connecting} onToggle={handleToggle} />

          <div className="flex items-center gap-2">
            {connected ? (
              <>
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span className="font-heading font-semibold text-accent">Conectado (Simulação)</span>
              </>
            ) : (
              <>
                <Shield className="h-5 w-5 text-muted-foreground" />
                <span className="font-heading font-semibold text-muted-foreground">Desconectado</span>
              </>
            )}
          </div>

          {connecting && (
            <div className="w-48">
              <Progress value={connectProgress} className="h-2" />
              <p className="text-xs text-muted-foreground text-center mt-1">A conectar...</p>
            </div>
          )}

          {connected && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-accent" />
              <span>Conexão simulada via {selectedServer.name}</span>
              <span className="text-xl">{selectedServer.flag}</span>
            </div>
          )}
        </div>

        {/* Security info panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 glow-card">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Estado</span>
            </div>
            <p className={`font-heading font-semibold ${connected ? "text-accent" : "text-muted-foreground"}`}>
              {connected ? "Protegido" : "Desprotegido"}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 glow-card">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Servidor</span>
            </div>
            <p className="font-heading font-semibold text-foreground">{selectedServer.flag} {selectedServer.name}</p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 glow-card">
            <div className="flex items-center gap-2 mb-2">
              {connected ? <EyeOff className="h-4 w-4 text-accent" /> : <Eye className="h-4 w-4 text-destructive" />}
              <span className="text-xs text-muted-foreground">IP Visível</span>
              <EducationalTooltip term="IP" explanation="O endereço IP é como o número da sua casa na internet. Sem VPN, todos podem ver o seu IP real." />
            </div>
            <p className={`font-heading font-semibold text-sm font-mono ${connected ? "text-accent" : "text-destructive"}`}>
              {connected ? simulatedVpnIp : simulatedRealIp}
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {connected ? "IP mascarado" : "IP real exposto"}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 glow-card">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Plano</span>
            </div>
            <p className="font-heading font-semibold text-foreground capitalize">{profile?.plan || "Gratuito"}</p>
          </div>
        </div>

        {/* Quick servers */}
        <div>
          <h2 className="font-heading font-semibold text-foreground mb-3">Servidores Rápidos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {servers.filter(s => !s.premium).map((server) => (
              <ServerCard
                key={server.id}
                {...server}
                selected={selectedServer.id === server.id}
                onClick={() => setSelectedServer(server)}
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
