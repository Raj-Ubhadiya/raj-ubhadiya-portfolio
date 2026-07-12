'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, Download } from 'lucide-react';
import { LinkedinIcon } from '@/components/ui/linkedin-icon';
import { GithubIcon } from '@/components/ui/github-icon';

const stats = [
  { value: '2.4+', label: 'Years Experience' },
  { value: '50+', label: 'UI Components' },
  { value: '45%', label: 'Faster Load Time' },
  { value: '35%', label: 'Smaller Bundle' },
];

export default function Hero() {
  return (
    <section id="hero" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento Grid: Photo + Text */}
        <div className="grid md:grid-cols-5 gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 rounded-2xl border bg-card overflow-hidden relative min-h-[320px] md:min-h-[420px] lg:min-h-[480px]"
          >
            <Image
              src="/images/profile.jpg"
              alt="Raj Ubhadiya"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-3 flex flex-col justify-center rounded-2xl border bg-card p-6 md:p-10"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 w-fit mb-6"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              Available for opportunities
            </motion.span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              Hi, I&apos;m Raj Ubhadiya
            </h1>

            <p className="text-base sm:text-lg text-primary font-medium mb-4">
              Frontend Developer · React.js · MERN Stack
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8 max-w-xl">
              I build scalable, performant, and user-friendly web applications
              using React.js, Next.js, TypeScript, and modern frontend
              technologies.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button
                variant="gradient"
                size="lg"
                onClick={() =>
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="gap-2"
              >
                View Projects
                <ArrowDown className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/resume.pdf"
                download
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Resume
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {[
                { href: 'https://linkedin.com/in/', icon: LinkedinIcon, label: 'LinkedIn' },
                { href: 'https://github.com/', icon: GithubIcon, label: 'GitHub' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
              className="rounded-2xl border bg-card p-5 md:p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
