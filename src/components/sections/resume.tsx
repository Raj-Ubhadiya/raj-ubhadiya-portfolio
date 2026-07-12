'use client';

import { AnimatedSection } from '@/components/ui/animated-section';
import { Button } from '@/components/ui/button';
import { Download, CheckCircle2 } from 'lucide-react';

const highlights = [
  '2.4+ years of professional experience',
  'React.js & Next.js ecosystem expert',
  'TypeScript for type-safe development',
  'Full MERN stack capabilities',
  'Performance optimization specialist',
  '50+ reusable components built',
];

export default function Resume() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="rounded-2xl border bg-card p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Download My Resume
                </h3>
                <ul className="space-y-3">
                  {highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 w-full md:w-auto">
                <Button
                  variant="gradient"
                  size="lg"
                  href="/resume.pdf"
                  download
                  className="w-full md:w-auto gap-2.5 text-base px-8"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
