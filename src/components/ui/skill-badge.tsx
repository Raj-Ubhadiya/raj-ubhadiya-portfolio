import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  skill: string;
  className?: string;
}

export function SkillBadge({ skill, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3.5 py-1.5 rounded-lg text-sm font-medium',
        'border border-border bg-card text-foreground',
        'hover:border-primary/50 hover:text-primary',
        'transition-colors duration-200',
        className
      )}
    >
      {skill}
    </span>
  );
}
