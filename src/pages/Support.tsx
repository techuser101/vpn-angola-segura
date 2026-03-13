import { DashboardLayout } from "@/components/DashboardLayout";
import { HelpCircle, Mail, FileText, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const educationalFaqs = [
  {
    q: "O que é uma VPN?",
    a: "VPN significa Rede Privada Virtual (Virtual Private Network). É uma tecnologia que cria um túnel encriptado entre o seu dispositivo e um servidor remoto, protegendo os seus dados de serem interceptados por terceiros. Imagine um túnel secreto que ninguém pode ver por dentro."
  },
  {
    q: "Como uma VPN protege a minha conexão?",
    a: "Quando você usa uma VPN, todo o seu tráfego de internet é encriptado antes de sair do seu dispositivo. Isso significa que mesmo que alguém intercepte os seus dados, não conseguirá lê-los. A VPN também mascara o seu endereço IP real, substituindo-o pelo endereço do servidor VPN."
  },
  {
    q: "Por que usar uma VPN?",
    a: "Existem várias razões: proteger dados em redes Wi-Fi públicas, manter a privacidade online impedindo que o seu provedor de internet veja os sites que visita, aceder a conteúdos bloqueados geograficamente, e proteger informações sensíveis como dados bancários."
  },
  {
    q: "VPN é legal usar?",
    a: "Na maioria dos países, incluindo Angola, usar uma VPN é perfeitamente legal. VPNs são ferramentas legítimas de privacidade e segurança usadas por empresas e indivíduos em todo o mundo. No entanto, actividades ilegais continuam sendo ilegais mesmo quando se usa uma VPN."
  },
  {
    q: "O que é encriptação?",
    a: "Encriptação é o processo de converter dados legíveis em código ilegível. Apenas quem tem a chave de desencriptação correta pode ler os dados. VPNs usam protocolos de encriptação avançados como AES-256, o mesmo padrão usado por governos e militares."
  },
  {
    q: "O que é um endereço IP?",
    a: "O endereço IP (Internet Protocol) é como o endereço da sua casa na internet. É um número único que identifica o seu dispositivo na rede. Sem VPN, websites e serviços podem ver o seu IP real e usá-lo para determinar a sua localização aproximada."
  },
  {
    q: "O que é o ISP e o que ele pode ver?",
    a: "ISP (Internet Service Provider) é o seu Provedor de Internet — a empresa que fornece a sua conexão à internet. Sem VPN, o ISP pode ver todos os sites que você visita, quanto tempo passa em cada um, e os dados que transmite. Com VPN, o ISP só vê que você está conectado a um servidor VPN."
  },
  {
    q: "Como funciona o roteamento de tráfego?",
    a: "Normalmente, quando acede a um site, o tráfego vai directamente do seu dispositivo para o site através do seu ISP. Com VPN, o tráfego é primeiro enviado ao servidor VPN (encriptado), e depois o servidor VPN acede ao site por si. A resposta faz o caminho inverso."
  },
];

const Support = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-primary" />
            Suporte & Educação
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Aprenda sobre tecnologia VPN e tire as suas dúvidas.
          </p>
        </div>

        {/* Educational banner */}
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
          <div className="flex items-start gap-3">
            <BookOpen className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                Simulador Educacional
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Esta aplicação é um <strong className="text-foreground">simulador educacional</strong> que demonstra como funciona a tecnologia VPN.
                Não realiza conexões VPN reais — o objectivo é ensinar os conceitos de forma prática e visual.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="rounded-xl border border-border bg-card p-6 glow-card">
          <div className="flex items-center gap-3">
            <Mail className="h-8 w-8 text-primary" />
            <div>
              <h3 className="font-heading font-semibold text-foreground">Contacto de Suporte</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Para dúvidas ou sugestões, envie um email para:
              </p>
              <a href="mailto:suporte@vpnangola.com" className="text-primary font-medium text-sm hover:underline mt-1 inline-block">
                suporte@vpnangola.com
              </a>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Perguntas Frequentes sobre VPN
          </h2>
          <div className="space-y-2">
            {educationalFaqs.map((faq, i) => (
              <button
                key={i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left rounded-xl border border-border bg-card p-4 glow-card transition-all hover:border-primary/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading font-semibold text-foreground text-sm">{faq.q}</h3>
                  {openIndex === i ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
                {openIndex === i && (
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{faq.a}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Support;
