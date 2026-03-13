import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ServerCard } from "@/components/ServerCard";
import { servers, getBestServer } from "@/data/servers";
import { Globe, Lock, Zap } from "lucide-react";
import { toast } from "sonner";

const Servers = () => {
  const [selectedServer, setSelectedServer] = useState(servers[0].id);

  const freeServers = servers.filter(s => !s.premium);
  const premiumServers = servers.filter(s => s.premium);

  const handleAutoSelect = () => {
    const best = getBestServer();
    setSelectedServer(best.id);
    toast.success(`Melhor servidor seleccionado: ${best.flag} ${best.name} (${best.latency}ms)`);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
              <Globe className="h-6 w-6 text-primary" />
              Servidores
            </h1>
            <p className="text-muted-foreground text-sm mt-1">Escolha um servidor para simular a conexão</p>
          </div>
          <button
            onClick={handleAutoSelect}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-heading font-semibold hover:bg-primary/20 transition-colors"
          >
            <Zap className="h-4 w-4" />
            Escolher melhor servidor
          </button>
        </div>

        <div className="rounded-xl border border-border bg-card/50 p-4 text-sm text-muted-foreground">
          <p>
            💡 <strong className="text-foreground">Dica educacional:</strong> Aplicações VPN reais seleccionam automaticamente o servidor mais próximo ou com menor latência para garantir a melhor velocidade de conexão.
          </p>
        </div>

        <div>
          <h2 className="font-heading font-semibold text-foreground mb-3">Servidores Gratuitos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {freeServers.map((server) => (
              <ServerCard
                key={server.id}
                {...server}
                selected={selectedServer === server.id}
                onClick={() => setSelectedServer(server.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <Lock className="h-4 w-4 text-accent" />
            Servidores Premium
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {premiumServers.map((server) => (
              <ServerCard
                key={server.id}
                {...server}
                selected={selectedServer === server.id}
                onClick={() => setSelectedServer(server.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Servers;
