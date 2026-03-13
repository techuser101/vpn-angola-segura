import { useState, useCallback } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { VpnConnectButton } from "@/components/VpnConnectButton";
import { ServerCard } from "@/components/ServerCard";
import { servers } from "@/data/servers";
import { Shield, ShieldCheck, Lock, Globe } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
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
      return;
    }
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 2000);
  }, [connected]);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Status hero */}
        <div className="flex flex-col items-center gap-6 py-8">
          <VpnConnectButton connected={connected} connecting={connecting} onToggle={handleToggle} />

          <div className="flex items-center gap-2">
            {connected ? (
              <>
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span className="font-heading font-semibold text-accent">Conectado</span>
              </>
            ) : (
              <>
                <Shield className="h-5 w-5 text-muted-foreground" />
                <span className="font-heading font-semibold text-muted-foreground">Desconectado</span>
              </>
            )}
          </div>

          {connected && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-accent" />
              <span>Conexão segura via {selectedServer.name}</span>
              <span className="text-xl">{selectedServer.flag}</span>
            </div>
          )}
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 glow-card">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Servidor</span>
            </div>
            <p className="font-heading font-semibold text-foreground">{selectedServer.flag} {selectedServer.name}</p>
          </div>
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
