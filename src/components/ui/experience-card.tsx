'use client';

import { Experience } from '@/types';
import { Badge } from '@/components/ui/badge';
import { AnimatedSection } from '@/components/ui/animated-section';
import { Calendar } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <div className="rounded-2xl border bg-card p-6 h-full hover:border-primary/30 transition-colors duration-300">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground leading-tight">
              {experience.role}
            </h3>
            <p className="text-sm text-primary font-medium mt-1">
              {experience.company}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
          <Calendar className="w-3.5 h-3.5" />
          <span>{experience.duration}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {experience.techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-[11px]">
              {tech}
            </Badge>
          ))}
        </div>

        <ul className="space-y-2 mb-4">
          {experience.responsibilities.map((resp, i) => (
            <li
              key={i}
              className="text-sm text-muted-foreground leading-relaxed"
            >
              {resp}
            </li>
          ))}
        </ul>

        {experience.achievements && experience.achievements.length > 0 && (
          <div className="border-t border-border pt-4 space-y-1.5">
            {experience.achievements.map((ach, i) => (
              <p key={i} className="text-sm text-emerald-500 dark:text-emerald-400">
                ✓ {ach}
              </p>
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
