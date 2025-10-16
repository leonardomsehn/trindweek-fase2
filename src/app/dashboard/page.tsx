'use client';

import { Clock } from "lucide-react";
import SearchBar from "@/app/components/SearchBar";
import { useRouter } from "next/navigation";

const recentSearches = [
  "Desenvolvedor Backend Sênior com experiência em Python e AWS",
  "Designer UX/UI especialista em mobile",
  "Gerente de Produto com experiência em SaaS B2B",
  "Engenheiro de Machine Learning focado em NLP",
];

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            Encontre o talento <span className="text-gradient">perfeito</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8">
            Use linguagem natural para descrever o profissional que você precisa.
            Nossa IA encontra os melhores matches para você.
          </p>

          {/* Main Search */}
          <div className="mb-8">
            <SearchBar />
          </div>

          {/* Quick Tips */}
          <div className="flex flex-wrap justify-center gap-3 text-sm text-text-muted">
            <span className="px-4 py-2 rounded-full bg-card/50 border border-border">
              💡 Seja específico sobre habilidades
            </span>
            <span className="px-4 py-2 rounded-full bg-card/50 border border-border">
              🎯 Mencione nível de experiência
            </span>
            <span className="px-4 py-2 rounded-full bg-card/50 border border-border">
              🌍 Indique localização se necessário
            </span>
          </div>
        </div>

        {/* Recent Searches */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-text-muted" />
            <h2 className="text-lg font-semibold text-foreground">Buscas Recentes</h2>
          </div>

          <div className="grid gap-3">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => router.push(`/results?q=${encodeURIComponent(search)}`)}
                className="text-left p-4 rounded-xl bg-card border-2 border-border hover:border-primary transition-smooth group"
              >
                <p className="text-text-secondary group-hover:text-foreground transition-fast">
                  {search}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
