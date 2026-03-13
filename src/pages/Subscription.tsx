import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { CreditCard, Check, Zap, Globe, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const plans = [
  {
    name: "Gratuito",
    price: "0 AOA",
    features: ["3 servidores", "Velocidade limitada", "Suporte básico"],
    current: true,
  },
  {
    name: "Premium",
    price: "2.500 AOA/mês",
    features: ["Todos os servidores", "Velocidade ilimitada", "Sem anúncios", "Suporte prioritário"],
    current: false,
    highlighted: true,
  },
];

const Subscription = () => {
  const { user } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  const currentPlan = profile?.plan || "gratuito";

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
          <CreditCard className="h-6 w-6 text-primary" />
          Assinatura
        </h1>
        <p className="text-muted-foreground text-sm">
          Plano atual: <span className="text-foreground font-semibold capitalize">{currentPlan}</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 transition-all ${
                plan.highlighted
                  ? "border-accent bg-accent/5 glow-success"
                  : "border-border bg-card glow-card"
              }`}
            >
              <h3 className="font-heading font-bold text-xl text-foreground">{plan.name}</h3>
              <p className="text-2xl font-heading font-bold text-foreground mt-2">{plan.price}</p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-accent flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full mt-6"
                variant={plan.highlighted ? "default" : "outline"}
                disabled={currentPlan === plan.name.toLowerCase()}
                onClick={() => toast.info("Sistema de pagamento em breve!")}
              >
                {currentPlan === plan.name.toLowerCase() ? "Plano Atual" : "Atualizar"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Subscription;
