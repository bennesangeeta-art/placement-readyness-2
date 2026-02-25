import { cn } from '../../lib/utils';
import { type ReactNode } from 'react';

export interface PrimaryWorkspaceProps {
  children: ReactNode;
  className?: string;
}

export function PrimaryWorkspace({
  children,
  className,
}: PrimaryWorkspaceProps) {
  return (
    <main
      className={cn(
        'w-[70%] bg-background',
        'p-6',
        className
      )}
    >
      {children}
    </main>
  );
}
