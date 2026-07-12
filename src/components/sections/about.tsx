'use client';

import { AnimatedSection } from '@/components/ui/animated-section';
import { SectionHeading } from '@/components/ui/section-heading';
import { MapPin, GraduationCap, Code2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading title="About Me" label="Introduction" />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {/* Main about text - spans 2 columns */}
          <AnimatedSection delay={0.1} className="md:col-span-2">
            <div className="rounded-2xl border bg-card p-6 md:p-8 h-full">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a{' '}
                  <span className="text-foreground font-medium">
                    Frontend Developer
                  </span>{' '}
                  with{' '}
                  <span className="text-foreground font-medium">
                    2.4+ years
                  </span>{' '}
                  of experience building scalable, performant, and
                  user-friendly web applications. I specialize in React.js,
                  Next.js, TypeScript, and the MERN stack.
                </p>
                <p>
                  My focus lies in creating clean, reusable component
                  architectures that drive consistency across applications.
                  I have a strong emphasis on performance optimization —
                  implementing lazy loading, code splitting, and bundle size
                  reduction strategies that deliver measurable results.
                </p>
                <p>
                  I thrive in collaborative environments where I can work
                  closely with backend developers, designers, and
                  stakeholders to translate requirements into polished,
                  production-ready features. From enterprise dashboards to
                  full-stack SaaS products, I bring both technical depth and
                  product awareness to every project.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Info cards - 1 column */}
          <AnimatedSection delay={0.2} className="space-y-4 md:space-y-6">
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">
                  Specialization
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                React.js, Next.js, TypeScript, MERN Stack
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">
                  Education
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                B.Tech IT · CGPA 8.15
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                Govt. Engineering College, Gandhinagar
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">
                  Location
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Ahmedabad, Gujarat, India
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
