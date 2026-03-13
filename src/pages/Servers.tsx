import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ServerCard } from "@/components/ServerCard";
import { servers } from "@/data/servers";
import { Globe, Lock } from "lucide-react";

const Servers = () => {
  const [selectedServer, setSelectedServer] = useState(servers[0].id);

  const freeServers = servers.filter(s => !s.premium);
  const premiumServers = servers.filter(s => s.premium);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <Globe className="h-6 w-6 text-primary" />
            Servidores
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Escolha um servidor para se conectar</p>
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
