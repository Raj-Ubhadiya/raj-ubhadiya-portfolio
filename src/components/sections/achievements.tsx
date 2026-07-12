'use client';

import { AnimatedSection } from '@/components/ui/animated-section';
import { achievements } from '@/data/achievements';
import { Trophy, Award } from 'lucide-react';

export default function Achievements() {
  const items = achievements.filter((a) => a.type !== 'stat');

  if (items.length === 0) return null;

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {items.map((item, index) => {
            const Icon = item.type === 'competition' ? Trophy : Award;
            return (
              <AnimatedSection key={item.id} delay={index * 0.1}>
                <div className="rounded-2xl border bg-card p-6 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
