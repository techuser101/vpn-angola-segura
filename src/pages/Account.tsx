import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { User, Save } from "lucide-react";

const Account = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (profile) setName(profile.name || "");
  }, [profile]);

  const updateProfile = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("profiles").update({ name, updated_at: new Date().toISOString() }).eq("id", user!.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Perfil atualizado!");
    },
    onError: (e: any) => toast.error(e.message),
  });

  if (isLoading) return <DashboardLayout><div className="flex items-center justify-center h-64 text-muted-foreground">A carregar...</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="max-w-lg mx-auto space-y-6">
        <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
          <User className="h-6 w-6 text-primary" />
          Minha Conta
        </h1>

        <div className="rounded-xl border border-border bg-card p-6 glow-card space-y-4">
          <div className="space-y-2">
            <Label>Nome</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={profile?.email || user?.email || ""} disabled className="opacity-60" />
          </div>
          <div className="space-y-2">
            <Label>Plano Atual</Label>
            <Input value={profile?.plan || "gratuito"} disabled className="opacity-60 capitalize" />
          </div>
          <div className="space-y-2">
            <Label>Membro desde</Label>
            <Input value={profile?.created_at ? new Date(profile.created_at).toLocaleDateString("pt-AO") : ""} disabled className="opacity-60" />
          </div>
          <Button onClick={() => updateProfile.mutate()} disabled={updateProfile.isPending} className="w-full">
            <Save className="h-4 w-4 mr-2" />
            Guardar Alterações
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Account;
