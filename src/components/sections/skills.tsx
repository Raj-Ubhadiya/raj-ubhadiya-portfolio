'use client';

import { AnimatedSection } from '@/components/ui/animated-section';
import { SectionHeading } from '@/components/ui/section-heading';
import { SkillBadge } from '@/components/ui/skill-badge';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  const allSkills = skillCategories.flatMap((cat) => cat.skills);

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Skills & Technologies"
            label="What I work with"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="rounded-2xl border bg-card p-6 md:p-8">
            <div className="flex flex-wrap gap-2.5">
              {allSkills.map((skill, index) => (
                <AnimatedSection key={skill} delay={index * 0.02}>
                  <SkillBadge skill={skill} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
