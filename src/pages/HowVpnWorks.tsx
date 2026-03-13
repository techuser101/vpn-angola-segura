import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Shield, Lock, Globe, Monitor, Server, Wifi, Info } from "lucide-react";
import { EducationalTooltip } from "@/components/EducationalTooltip";

const HowVpnWorks = () => {
  const [vpnActive, setVpnActive] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [step, setStep] = useState(0);

  const handleToggle = () => {
    if (vpnActive) {
      setVpnActive(false);
      setStep(0);
      return;
    }
    setAnimating(true);
    setStep(1);
    setTimeout(() => setStep(2), 1200);
    setTimeout(() => setStep(3), 2400);
    setTimeout(() => {
      setVpnActive(true);
      setAnimating(false);
    }, 3600);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            Como Funciona uma VPN
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Veja visualmente como a tecnologia VPN protege a sua conexão à internet.
          </p>
        </div>

        {/* Interactive diagram */}
        <div className="rounded-xl border border-border bg-card p-6 md:p-8 glow-card">
          <h2 className="font-heading font-semibold text-foreground mb-6 text-center">
            Fluxo de Conexão VPN
          </h2>

          {/* Diagram */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 py-8">
            {/* Device */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 ${
                step >= 1 ? "border-primary bg-primary/10 glow-primary" : "border-border bg-secondary"
              }`}>
                <Monitor className="h-8 w-8 text-primary" />
              </div>
              <span className="text-xs font-heading font-semibold text-foreground">Seu Dispositivo</span>
              <EducationalTooltip term="Seu Dispositivo" explanation="O computador, telemóvel ou tablet que está a usar para aceder à internet." />
            </div>

            {/* Arrow 1 */}
            <div className="flex-1 flex items-center justify-center min-w-[60px] md:min-w-[80px]">
              <div className="relative w-full h-8 flex items-center">
                <div className={`h-0.5 w-full transition-all duration-700 ${
                  step >= 1 ? "bg-primary" : "bg-border"
                }`} />
                {step >= 1 && step < 4 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-center gap-1 bg-card px-2 py-0.5 rounded border border-primary/30">
                      <Lock className="h-3 w-3 text-accent" />
                      <span className="text-[10px] text-accent font-semibold">Encriptado</span>
                    </div>
                  </div>
                )}
                {step >= 1 && (
                  <div className="absolute right-0 w-0 h-0 border-l-8 border-l-primary border-y-4 border-y-transparent" />
                )}
              </div>
            </div>

            {/* VPN Server */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 ${
                step >= 2 ? "border-accent bg-accent/10 glow-success" : "border-border bg-secondary"
              }`}>
                <Server className="h-8 w-8 text-accent" />
              </div>
              <span className="text-xs font-heading font-semibold text-foreground">Servidor VPN</span>
              <EducationalTooltip term="Servidor VPN" explanation="Um computador remoto que recebe os seus dados encriptados, desencripta-os e acede à internet por si, escondendo a sua identidade real." />
            </div>

            {/* Arrow 2 */}
            <div className="flex-1 flex items-center justify-center min-w-[60px] md:min-w-[80px]">
              <div className="relative w-full h-8 flex items-center">
                <div className={`h-0.5 w-full transition-all duration-700 ${
                  step >= 3 ? "bg-accent" : "bg-border"
                }`} />
                {step >= 3 && (
                  <div className="absolute right-0 w-0 h-0 border-l-8 border-l-accent border-y-4 border-y-transparent" />
                )}
              </div>
            </div>

            {/* Internet */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 ${
                step >= 3 ? "border-accent bg-accent/5" : "border-border bg-secondary"
              }`}>
                <Globe className="h-8 w-8 text-foreground" />
              </div>
              <span className="text-xs font-heading font-semibold text-foreground">Internet</span>
            </div>
          </div>

          {/* Step description */}
          <div className="text-center min-h-[48px] flex items-center justify-center">
            {step === 0 && (
              <p className="text-sm text-muted-foreground">Clique no botão abaixo para ver o processo de conexão VPN.</p>
            )}
            {step === 1 && (
              <p className="text-sm text-primary animate-fade-in">📡 Passo 1: O seu dispositivo encripta os dados e envia ao servidor VPN...</p>
            )}
            {step === 2 && (
              <p className="text-sm text-accent animate-fade-in">🔒 Passo 2: O servidor VPN recebe e desencripta os dados de forma segura...</p>
            )}
            {step === 3 && (
              <p className="text-sm text-accent animate-fade-in">🌐 Passo 3: O servidor VPN acede à internet por si, escondendo a sua identidade...</p>
            )}
            {vpnActive && (
              <p className="text-sm text-accent animate-fade-in font-semibold">✅ Conexão VPN simulada com sucesso! O seu tráfego está protegido.</p>
            )}
          </div>

          <div className="flex justify-center mt-4">
            <button
              onClick={handleToggle}
              disabled={animating}
              className={`px-8 py-3 rounded-xl font-heading font-semibold text-sm transition-all duration-300 ${
                vpnActive
                  ? "bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              } ${animating ? "opacity-60 cursor-wait" : ""}`}
            >
              {animating ? "A conectar..." : vpnActive ? "Desconectar Simulação" : "Simular Conexão VPN"}
            </button>
          </div>
        </div>

        {/* Before / After comparison */}
        <div>
          <h2 className="font-heading font-semibold text-foreground mb-4">Comparação: Sem VPN vs Com VPN</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Without VPN */}
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
              <h3 className="font-heading font-semibold text-destructive flex items-center gap-2 mb-4">
                <Wifi className="h-5 w-5" />
                Sem VPN
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-0.5">✗</span>
                  <span>Endereço IP visível para todos os sites</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-0.5">✗</span>
                  <span>O provedor de internet vê todo o seu tráfego</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-0.5">✗</span>
                  <span>Localização real exposta</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive mt-0.5">✗</span>
                  <span>Dados podem ser interceptados em redes públicas</span>
                </li>
              </ul>
            </div>

            {/* With VPN */}
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
              <h3 className="font-heading font-semibold text-accent flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5" />
                Com VPN
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent mt-0.5">✓</span>
                  <span>Tráfego encriptado e protegido</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent mt-0.5">✓</span>
                  <span>Endereço IP real escondido</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent mt-0.5">✓</span>
                  <span>Localização mascarada pelo servidor VPN</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent mt-0.5">✓</span>
                  <span>ISP não consegue ver os sites que visita</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Network flow */}
        <div className="rounded-xl border border-border bg-card p-6 glow-card">
          <h2 className="font-heading font-semibold text-foreground mb-4">Fluxo de Rede</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
              <span className="text-xs font-heading font-semibold text-destructive bg-destructive/10 px-2 py-1 rounded">SEM VPN</span>
              <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                <span>Utilizador</span>
                <span className="text-destructive">→</span>
                <span>ISP (vê tudo)</span>
                <span className="text-destructive">→</span>
                <span>Internet</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20">
              <span className="text-xs font-heading font-semibold text-accent bg-accent/10 px-2 py-1 rounded">COM VPN</span>
              <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                <span>Utilizador</span>
                <span className="text-accent">→</span>
                <span className="flex items-center gap-1"><Lock className="h-3 w-3 text-accent" /> Túnel Encriptado</span>
                <span className="text-accent">→</span>
                <span>Servidor VPN</span>
                <span className="text-accent">→</span>
                <span>Internet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HowVpnWorks;
