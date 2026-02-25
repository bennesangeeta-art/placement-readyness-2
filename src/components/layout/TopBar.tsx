import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';

export interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'shipped';
  className?: string;
}

export function TopBar({
  projectName,
  currentStep,
  totalSteps,
  status,
  className,
}: TopBarProps) {
  const statusLabels = {
    'not-started': 'Not Started',
    'in-progress': 'In Progress',
    'shipped': 'Shipped',
  };

  return (
    <header
      className={cn(
        'w-full border-b border-foreground/10 bg-white',
        'px-6 py-4',
        className
      )}
    >
      <div className="flex items-center justify-between max-w-[1400px] mx-auto">
        {/* Left: Project name */}
        <div className="flex items-center">
          <span className="font-serif text-lg text-foreground">
            {projectName}
          </span>
        </div>

        {/* Center: Progress indicator */}
        <div className="flex items-center">
          <span className="text-sm text-foreground/60">
            Step {currentStep} / {totalSteps}
          </span>
        </div>

        {/* Right: Status badge */}
        <div className="flex items-center">
          <Badge variant={status}>
            {statusLabels[status]}
          </Badge>
        </div>
      </div>
    </header>
  );
}
