import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  label?: string;
  className?: string;
}

export function SectionHeading({
  title,
  label,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-10', className)}>
      {label && (
        <span className="text-xs font-medium text-primary uppercase tracking-widest mb-2 block">
          {label}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
    </div>
  );
}
