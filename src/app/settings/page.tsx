'use client';

import { Bell, Lock, User, Palette } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { toast } from "sonner";

export default function Settings() {
  const handleSave = () => {
    toast.success("Configurações salvas com sucesso!");
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Configurações</h1>
          <p className="text-text-secondary mb-8">Gerencie suas preferências e configurações da conta</p>

          <div className="space-y-6">
            {/* Profile Settings */}
            <div className="gradient-card rounded-xl p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-4">
                <User className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Perfil</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome completo</label>
                  <input
                    type="text"
                    defaultValue="Ana Silva"
                    className="w-full px-4 py-3 bg-input border-2 border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-smooth"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="ana.silva@email.com"
                    className="w-full px-4 py-3 bg-input border-2 border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-smooth"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <textarea
                    rows={3}
                    defaultValue="Desenvolvedora backend apaixonada por criar soluções escaláveis"
                    className="w-full px-4 py-3 bg-input border-2 border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-smooth"
                  />
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="gradient-card rounded-xl p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Notificações</h2>
              </div>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-text-secondary">Novos matches de talentos</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-text-secondary">Mensagens de recrutadores</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-text-secondary">Atualizações do sistema</span>
                  <input type="checkbox" className="w-5 h-5" />
                </label>
              </div>
            </div>

            {/* Security */}
            <div className="gradient-card rounded-xl p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Segurança</h2>
              </div>
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  Alterar senha
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Autenticação de dois fatores
                </Button>
                <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive border-destructive/30">
                  Excluir conta
                </Button>
              </div>
            </div>

            {/* Appearance */}
            <div className="gradient-card rounded-xl p-6 border-2 border-border">
              <div className="flex items-center gap-3 mb-4">
                <Palette className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Aparência</h2>
              </div>
              <p className="text-text-secondary text-sm mb-4">
                O tema escuro está ativado por padrão para melhor experiência visual
              </p>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button size="lg" onClick={handleSave}>
                Salvar alterações
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
