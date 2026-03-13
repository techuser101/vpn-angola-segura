import { DashboardLayout } from "@/components/DashboardLayout";
import { HelpCircle, Mail, MessageCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const faqs = [
  { q: "Como funciona o VPN Angola?", a: "O VPN Angola encripta a sua conexão à internet, protegendo os seus dados e permitindo acesso seguro a conteúdos online." },
  { q: "Posso usar em vários dispositivos?", a: "Sim, com o plano Premium pode usar em até 5 dispositivos simultaneamente." },
  { q: "Como mudo de servidor?", a: "Vá à página de Servidores, escolha o servidor desejado e clique para se conectar." },
  { q: "Como cancelo a minha assinatura?", a: "Vá à página de Assinatura e clique em gerir a sua assinatura. Pode cancelar a qualquer momento." },
];

const Support = () => {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-primary" />
            Suporte
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Precisa de ajuda? Estamos aqui para si.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => toast.info("Email: suporte@vpnangola.com")}
            className="rounded-xl border border-border bg-card p-6 glow-card text-left hover:border-primary/50 transition-colors"
          >
            <Mail className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-heading font-semibold text-foreground">Email</h3>
            <p className="text-sm text-muted-foreground mt-1">Envie-nos um email</p>
          </button>
          <button
            onClick={() => toast.info("Chat disponível em breve!")}
            className="rounded-xl border border-border bg-card p-6 glow-card text-left hover:border-primary/50 transition-colors"
          >
            <MessageCircle className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-heading font-semibold text-foreground">Chat ao Vivo</h3>
            <p className="text-sm text-muted-foreground mt-1">Fale connosco em tempo real</p>
          </button>
        </div>

        <div>
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Perguntas Frequentes
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-4 glow-card">
                <h3 className="font-heading font-semibold text-foreground text-sm">{faq.q}</h3>
                <p className="text-sm text-muted-foreground mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Support;
