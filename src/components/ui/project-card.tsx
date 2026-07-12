'use client';

import Image from 'next/image';
import { Project } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/ui/animated-section';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured }: ProjectCardProps) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <div
        className={`rounded-2xl border bg-card overflow-hidden hover:border-primary/30 transition-all duration-300 group h-full flex flex-col ${featured ? 'md:grid md:grid-cols-2' : ''
          }`}
      >
        {/* Preview area */}
        <div
          className={`relative bg-secondary overflow-hidden border-b border-border group-hover:bg-primary/5 transition-colors duration-300 ${featured ? 'h-48 md:h-auto' : 'h-48'
            }`}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-primary/15 group-hover:text-primary/25 transition-colors">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          {project.featured && (
            <span className="inline-flex self-start items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary mb-3">
              Featured
            </span>
          )}
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="text-[11px]">
                {tech}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2 mt-auto">
            {project.githubUrl && (
              <Button
                variant="outline"
                size="sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                Code
              </Button>
            )}
            {project.liveUrl && (
              <Button
                variant="outline"
                size="sm"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live
              </Button>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
