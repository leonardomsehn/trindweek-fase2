'use client';

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import SearchBar from "@/app/components/SearchBar";
import TalentCard from "@/app/components/TalentCard";
import { Loader2 } from "lucide-react";

// Mock data
const mockTalents = [
  {
    id: "1",
    name: "Ana Silva",
    title: "Desenvolvedora Backend Sênior",
    location: "São Paulo, SP",
    matchScore: 95,
    summary: "Desenvolvedora backend com 8 anos de experiência em Python, Django e AWS. Especialista em arquitetura de microsserviços e otimização de performance.",
    skills: ["Python", "Django", "AWS", "Docker", "PostgreSQL", "Redis"],
    verifiedSkills: ["Python", "Django", "AWS", "Docker"],
    avatar: "",
  },
  {
    id: "2",
    name: "Carlos Mendes",
    title: "Desenvolvedor Full Stack",
    location: "Rio de Janeiro, RJ",
    matchScore: 88,
    summary: "Full stack developer com forte background em Python e React. Experiência em construção de APIs RESTful e aplicações escaláveis.",
    skills: ["Python", "React", "Node.js", "MongoDB", "TypeScript"],
    verifiedSkills: ["Python", "React", "TypeScript"],
    avatar: "",
  },
  {
    id: "3",
    name: "Mariana Costa",
    title: "Engenheira de Software",
    location: "Belo Horizonte, MG",
    matchScore: 85,
    summary: "Engenheira de software apaixonada por resolver problemas complexos. Experiência em Python, cloud computing e DevOps practices.",
    skills: ["Python", "AWS", "Kubernetes", "Terraform", "CI/CD"],
    verifiedSkills: ["Python", "AWS"],
    avatar: "",
  },
  {
    id: "4",
    name: "Rafael Oliveira",
    title: "Arquiteto de Soluções",
    location: "Curitiba, PR",
    matchScore: 82,
    summary: "Arquiteto de soluções com expertise em design de sistemas distribuídos e cloud native. Forte conhecimento em Python e infraestrutura AWS.",
    skills: ["Python", "AWS", "Microservices", "System Design", "GraphQL"],
    verifiedSkills: ["Python", "Microservices"],
    avatar: "",
  },
];

export default function Results() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [talents, setTalents] = useState(mockTalents);
  const query = searchParams.get("q") || "";

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setTalents(mockTalents);
      setLoading(false);
    }, 800);
  }, [query]);

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="sticky top-0 z-10 pb-6 pt-2 bg-background/80 backdrop-blur-sm">
          <SearchBar defaultValue={query} />
          <div className="mt-4 flex items-center justify-between">
            <p className="text-text-secondary">
              {loading ? "Buscando..." : `${talents.length} talentos encontrados`}
            </p>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-4 max-w-4xl">
            {talents.map((talent) => (
              <TalentCard key={talent.id} {...talent} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
