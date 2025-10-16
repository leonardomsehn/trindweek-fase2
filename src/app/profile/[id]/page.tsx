'use client';

import { MapPin, Briefcase, Mail, Linkedin, Github, User, Star } from "lucide-react";
import SkillBadge from "@/app/components/SkillBadge";
import { Button } from "@/app/components/ui/button";

// Mock data
const mockProfile = {
  id: "1",
  name: "Ana Silva",
  title: "Desenvolvedora Backend Sênior",
  location: "São Paulo, SP",
  email: "ana.silva@email.com",
  linkedin: "linkedin.com/in/anasilva",
  github: "github.com/anasilva",
  matchScore: 95,
  summary: "Desenvolvedora backend com 8 anos de experiência, especializada em criar sistemas escaláveis e de alta performance. Tenho forte expertise em Python, Django e AWS, com um histórico comprovado de liderança técnica em projetos complexos de microsserviços.",
  experience: [
    {
      title: "Senior Backend Developer",
      company: "Tech Corp",
      period: "2020 - Presente",
      description: "Liderança técnica no desenvolvimento de uma plataforma de e-commerce que processa 1M+ transações/dia.",
    },
    {
      title: "Backend Developer",
      company: "StartupXYZ",
      period: "2017 - 2020",
      description: "Desenvolvimento de APIs RESTful e arquitetura de microsserviços.",
    },
  ],
  skills: ["Python", "Django", "AWS", "Docker", "PostgreSQL", "Redis", "Kubernetes", "GraphQL"],
  verifiedSkills: ["Python", "Django", "AWS", "Docker"],
  matchJustification: [
    {
      text: "Desenvolvedora backend com 8 anos de experiência",
      highlight: "8 anos de experiência",
    },
    {
      text: "Especialista em Python, Django e AWS",
      highlight: "Python, Django e AWS",
    },
    {
      text: "Experiência comprovada em arquitetura de microsserviços",
      highlight: "microsserviços",
    },
  ],
  avatar: "",
};

export default function Profile({ params }: { params: { id: string } }) {
  const isOwner = params.id === "me";
  const profile = mockProfile;

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 70) return "text-primary";
    return "text-warning-foreground";
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Card */}
          <div className="gradient-card rounded-xl p-8 mb-6 border-2 border-border">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name} className="w-24 h-24 rounded-full object-cover" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="h-12 w-12 text-primary" />
                  </div>
                )}
                {!isOwner && (
                  <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-sm font-bold bg-background border-2 border-primary ${getMatchColor(profile.matchScore)} flex items-center gap-1`}>
                    <Star className="h-4 w-4 fill-current" />
                    {profile.matchScore}%
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                <div className="flex flex-wrap gap-4 text-text-secondary mb-4">
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {profile.title}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-smooth text-sm">
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                  <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-smooth text-sm">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted-foreground/20 transition-smooth text-sm">
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Match Justification (Only for recruiters) */}
          {!isOwner && (
            <div className="gradient-card rounded-xl p-6 mb-6 border-2 border-primary/30">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-primary fill-current" />
                Por que este talento é um ótimo match
              </h2>
              <div className="space-y-3">
                {profile.matchJustification.map((item, index) => (
                  <p key={index} className="text-text-secondary">
                    {item.text.split(item.highlight).map((part, i, arr) => (
                      <span key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className="text-primary font-semibold">{item.highlight}</span>
                        )}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="gradient-card rounded-xl p-6 mb-6 border-2 border-border">
            <h2 className="text-xl font-bold mb-4">Resumo</h2>
            <p className="text-text-secondary leading-relaxed">{profile.summary}</p>
          </div>

          {/* Skills */}
          <div className="gradient-card rounded-xl p-6 mb-6 border-2 border-border">
            <h2 className="text-xl font-bold mb-4">Habilidades</h2>
            <div className="flex flex-wrap gap-3">
              {profile.skills.map((skill) => (
                <SkillBadge
                  key={skill}
                  skill={skill}
                  verified={profile.verifiedSkills.includes(skill)}
                  showVerifyButton={isOwner && !profile.verifiedSkills.includes(skill)}
                />
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="gradient-card rounded-xl p-6 border-2 border-border">
            <h2 className="text-xl font-bold mb-4">Experiência</h2>
            <div className="space-y-6">
              {profile.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <h3 className="text-lg font-semibold">{exp.title}</h3>
                  <p className="text-text-muted text-sm mb-2">
                    {exp.company} • {exp.period}
                  </p>
                  <p className="text-text-secondary">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
