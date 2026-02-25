import { cn } from '../../lib/utils';

export interface ContextHeaderProps {
  headline: string;
  subtext: string;
  className?: string;
}

export function ContextHeader({
  headline,
  subtext,
  className,
}: ContextHeaderProps) {
  return (
    <div
      className={cn(
        'w-full bg-background',
        'px-6 py-10',
        className
      )}
    >
      <div className="max-w-[1400px] mx-auto">
        <h1 className="font-serif text-4xl text-foreground tracking-tight">
          {headline}
        </h1>
        <p className="mt-3 text-lg text-foreground/60 max-w-text">
          {subtext}
        </p>
      </div>
    </div>
  );
}
