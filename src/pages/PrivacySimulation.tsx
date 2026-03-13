import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Eye, EyeOff, Shield, ShieldOff, MapPin, Globe, Wifi, Lock } from "lucide-react";
import { EducationalTooltip } from "@/components/EducationalTooltip";

const PrivacySimulation = () => {
  const [vpnEnabled, setVpnEnabled] = useState(false);

  const simulatedRealIp = "196.28.45.123";
  const simulatedVpnIp = "185.76.142.89";
  const simulatedLocation = "Luanda, Angola";
  const simulatedVpnLocation = "Lisboa, Portugal";

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <Eye className="h-6 w-6 text-primary" />
            Simulação de Privacidade
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Veja o que diferentes entidades podem ver quando navega na internet, com e sem VPN.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-heading font-semibold transition-colors ${!vpnEnabled ? "text-destructive" : "text-muted-foreground"}`}>
            Sem VPN
          </span>
          <button
            onClick={() => setVpnEnabled(!vpnEnabled)}
            className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
              vpnEnabled ? "bg-accent" : "bg-muted"
            }`}
          >
            <div className={`absolute top-1 w-6 h-6 rounded-full bg-foreground transition-all duration-300 ${
              vpnEnabled ? "left-9" : "left-1"
            }`} />
          </button>
          <span className={`text-sm font-heading font-semibold transition-colors ${vpnEnabled ? "text-accent" : "text-muted-foreground"}`}>
            Com VPN
          </span>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-5 transition-all duration-500 ${
            vpnEnabled ? "border-accent/30 bg-accent/5" : "border-destructive/30 bg-destructive/5"
          }`}>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-5 w-5 text-primary" />
              <span className="text-sm font-heading font-semibold text-foreground">
                Endereço IP
              </span>
              <EducationalTooltip term="Endereço IP" explanation="Número único que identifica o seu dispositivo na internet. Sem VPN, qualquer site que visitar pode ver este número." />
            </div>
            <p className={`font-mono text-lg font-bold transition-all ${vpnEnabled ? "text-accent" : "text-destructive"}`}>
              {vpnEnabled ? simulatedVpnIp : simulatedRealIp}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {vpnEnabled ? "IP do servidor VPN (mascarado)" : "Seu IP real (visível)"}
            </p>
          </div>

          <div className={`rounded-xl border p-5 transition-all duration-500 ${
            vpnEnabled ? "border-accent/30 bg-accent/5" : "border-destructive/30 bg-destructive/5"
          }`}>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-sm font-heading font-semibold text-foreground">Localização</span>
            </div>
            <p className={`text-lg font-bold transition-all ${vpnEnabled ? "text-accent" : "text-destructive"}`}>
              {vpnEnabled ? simulatedVpnLocation : simulatedLocation}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {vpnEnabled ? "Localização do servidor VPN" : "Sua localização real"}
            </p>
          </div>
        </div>

        {/* What each party sees */}
        <div>
          <h2 className="font-heading font-semibold text-foreground mb-4">O que cada entidade pode ver</h2>
          <div className="space-y-3">
            {/* ISP */}
            <div className={`rounded-xl border p-5 transition-all duration-500 ${
              vpnEnabled ? "border-accent/20 bg-card" : "border-destructive/20 bg-card"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <Wifi className="h-5 w-5 text-primary" />
                <span className="font-heading font-semibold text-foreground text-sm">
                  ISP (Provedor de Internet)
                </span>
                <EducationalTooltip term="ISP" explanation="A empresa que fornece a sua internet (ex: Unitel, Angola Telecom). Sem VPN, eles podem ver tudo o que faz online." />
              </div>
              {vpnEnabled ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <EyeOff className="h-4 w-4" />
                    <span>Não consegue ver os sites que visita</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <Lock className="h-4 w-4" />
                    <span>Vê apenas tráfego encriptado</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span>Sabe que está conectado a um servidor VPN</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Vê todos os sites que visita</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Conhece o seu IP e localização</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Pode ver dados não encriptados</span>
                  </div>
                </div>
              )}
            </div>

            {/* Websites */}
            <div className={`rounded-xl border p-5 transition-all duration-500 ${
              vpnEnabled ? "border-accent/20 bg-card" : "border-destructive/20 bg-card"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <Globe className="h-5 w-5 text-primary" />
                <span className="font-heading font-semibold text-foreground text-sm">
                  Sites que Visita
                </span>
              </div>
              {vpnEnabled ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <EyeOff className="h-4 w-4" />
                    <span>Vê o IP do servidor VPN, não o seu</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <Shield className="h-4 w-4" />
                    <span>Localização mascarada</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Vê o seu IP real: {simulatedRealIp}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <MapPin className="h-4 w-4" />
                    <span>Sabe que está em {simulatedLocation}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Hackers */}
            <div className={`rounded-xl border p-5 transition-all duration-500 ${
              vpnEnabled ? "border-accent/20 bg-card" : "border-destructive/20 bg-card"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <ShieldOff className="h-5 w-5 text-primary" />
                <span className="font-heading font-semibold text-foreground text-sm">
                  Hackers (em redes públicas)
                </span>
              </div>
              {vpnEnabled ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <Lock className="h-4 w-4" />
                    <span>Dados completamente encriptados</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <EyeOff className="h-4 w-4" />
                    <span>Não conseguem interceptar informações</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Podem interceptar dados em Wi-Fi público</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Eye className="h-4 w-4" />
                    <span>Podem roubar credenciais não protegidas</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PrivacySimulation;
