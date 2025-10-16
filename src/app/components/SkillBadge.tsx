'use client';

import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "./ui/button";

interface SkillBadgeProps {
  skill: string;
  verified?: boolean;
  showVerifyButton?: boolean;
  onVerify?: () => void;
}

const SkillBadge = ({ skill, verified = false, showVerifyButton = false, onVerify }: SkillBadgeProps) => {
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-smooth ${
      verified 
        ? "bg-success/10 border-success/30 text-success-foreground" 
        : "bg-muted/30 border-border text-muted-foreground"
    }`}>
      {verified ? (
        <CheckCircle2 className="h-4 w-4 text-success" />
      ) : (
        <Circle className="h-4 w-4" />
      )}
      <span className="text-sm font-medium">{skill}</span>
      {!verified && showVerifyButton && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onVerify}
          className="h-6 px-2 text-xs text-primary hover:text-primary-foreground hover:bg-primary ml-1"
        >
          Verificar
        </Button>
      )}
    </div>
  );
};

export default SkillBadge;
