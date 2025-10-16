'use client';

import { User, MapPin, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";
import SkillBadge from "./SkillBadge";

interface TalentCardProps {
  id: string;
  name: string;
  title: string;
  location: string;
  matchScore: number;
  summary: string;
  skills: string[];
  verifiedSkills: string[];
  avatar?: string;
}

const TalentCard = ({
  id,
  name,
  title,
  location,
  matchScore,
  summary,
  skills,
  verifiedSkills,
  avatar
}: TalentCardProps) => {
  const router = useRouter();

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 70) return "text-primary";
    return "text-warning-foreground";
  };

  return (
    <div
      onClick={() => router.push(`/profile/${id}`)}
      className="group cursor-pointer p-6 rounded-xl gradient-card border-2 border-border hover:border-primary transition-smooth"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {avatar ? (
            <img src={avatar} alt={name} className="w-16 h-16 rounded-full object-cover" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
          )}
          <div className={`absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-xs font-bold bg-background border-2 border-primary ${getMatchColor(matchScore)}`}>
            {matchScore}%
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-fast">
                {name}
              </h3>
              <div className="flex items-center gap-3 mt-1 text-text-secondary text-sm">
                <span className="flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" />
                  {title}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {location}
                </span>
              </div>
            </div>
          </div>

          <p className="text-text-secondary text-sm mb-4 line-clamp-2">{summary}</p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 4).map((skill) => (
              <SkillBadge
                key={skill}
                skill={skill}
                verified={verifiedSkills.includes(skill)}
              />
            ))}
            {skills.length > 4 && (
              <span className="inline-flex items-center px-4 py-2 rounded-lg bg-muted/30 border-2 border-border text-text-muted text-sm">
                +{skills.length - 4} mais
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TalentCard;
