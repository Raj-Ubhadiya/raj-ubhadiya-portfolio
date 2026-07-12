import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Layers3, Sparkles, SwatchBook, Wand2 } from 'lucide-react';

const templates = [
  {
    id: '01',
    name: 'Signal Grid',
    icon: Layers3,
    vibe:
      'Bold product designer energy with dark surfaces, neon accents, and dashboard-style structure.',
    colors: ['#0B1020', '#12203A', '#3BE3C3', '#F4F7FB'],
    sections: ['Split hero', 'Proof strip', 'Experience rail', 'Featured case studies'],
    motion:
      'Soft glow pulses, staggered cards, and subtle parallax on section backgrounds.',
    bestFor:
      'A sharp, modern portfolio that feels startup-ready and technical without looking generic.',
    className:
      'border-cyan-400/30 bg-[radial-gradient(circle_at_top,_rgba(59,227,195,0.18),_transparent_42%),linear-gradient(180deg,_rgba(10,14,26,0.98),_rgba(11,16,32,0.98))] text-slate-100',
  },
  {
    id: '02',
    name: 'Canvas Story',
    icon: SwatchBook,
    vibe:
      'Editorial and warm, with oversized typography, earthy color, and story-first pacing.',
    colors: ['#F4EDE1', '#C96B3B', '#2C211B', '#8C9A7E'],
    sections: ['Manifesto hero', 'Story blocks', 'Sticky timeline', 'Narrative project cards'],
    motion:
      'Text reveals, layered paper panels, and gentle image drift for a crafted feel.',
    bestFor:
      'A portfolio that feels personal, memorable, and more premium than a standard tech landing page.',
    className:
      'border-orange-500/30 bg-[radial-gradient(circle_at_top_left,_rgba(201,107,59,0.2),_transparent_45%),linear-gradient(180deg,_#f4ede1,_#eadbc8)] text-stone-900',
  },
  {
    id: '03',
    name: 'Mono Architect',
    icon: Wand2,
    vibe:
      'Minimal and confident, using monochrome surfaces, fine lines, and case-study-first layout.',
    colors: ['#0D0D0D', '#202020', '#B8B8B8', '#F7F7F5'],
    sections: ['Statement hero', 'Capability matrix', 'Process blocks', 'Project dossier'],
    motion:
      'Clean panel transitions, line-draw accents, and restrained hover interactions.',
    bestFor:
      'A mature portfolio that feels senior, intentional, and easy for recruiters to scan fast.',
    className:
      'border-white/15 bg-[linear-gradient(180deg,_rgba(8,8,8,0.98),_rgba(24,24,24,0.98))] text-neutral-100',
  },
];

export const metadata: Metadata = {
  title: 'Design Preview | Raj Ubhadiya Portfolio',
  description: 'Preview alternate portfolio design directions before the full redesign.',
};

function ColorSwatches({ colors }: { colors: string[] }) {
  return (
    <div className="flex gap-2">
      {colors.map((color) => (
        <span
          key={color}
          className="h-8 w-8 rounded-full border border-white/15 shadow-sm"
          style={{ backgroundColor: color }}
          aria-label={color}
          title={color}
        />
      ))}
    </div>
  );
}

export default function DesignPreviewPage() {
  return (
    <div className="min-h-screen bg-background pt-24 text-foreground">
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.14),_transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Design Directions
            </div>
            <h1 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Choose the new visual direction before we redesign the full portfolio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              I kept your current portfolio intact and added three redesign concepts that feel
              meaningfully different. Pick one direction and we can turn it into the real site.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                Back to current portfolio
              </Link>
              <span className="text-sm text-muted-foreground">
                Reply with: <span className="font-semibold text-foreground">Template 1</span>,
                <span className="font-semibold text-foreground"> Template 2</span>, or
                <span className="font-semibold text-foreground"> Template 3</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {templates.map((template) => {
            const Icon = template.icon;

            return (
              <article
                key={template.id}
                className={`group overflow-hidden rounded-[2rem] border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 ${template.className}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] opacity-70">
                      Template {template.id}
                    </p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight">{template.name}</h2>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-3">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 opacity-90">{template.vibe}</p>

                <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/10 p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
                      Palette
                    </span>
                    <ColorSwatches colors={template.colors} />
                  </div>
                </div>

                <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/10 p-5 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
                    Layout Highlights
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {template.sections.map((section) => (
                      <span
                        key={section}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium"
                      >
                        {section}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
                      Motion Style
                    </p>
                    <p className="mt-2 text-sm leading-6 opacity-90">{template.motion}</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
                      Best Fit
                    </p>
                    <p className="mt-2 text-sm leading-6 opacity-90">{template.bestFor}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] opacity-70">
                      Pick this if you want
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      "{template.name}" as the new portfolio direction
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
