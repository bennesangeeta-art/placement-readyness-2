import { cn } from '../../lib/utils';
import { useState } from 'react';

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  proofInput?: string;
}

export interface ProofFooterProps {
  items: ChecklistItem[];
  onItemToggle?: (id: string, completed: boolean) => void;
  onProofInput?: (id: string, value: string) => void;
  className?: string;
}

export function ProofFooter({
  items,
  onItemToggle,
  onProofInput,
  className,
}: ProofFooterProps) {
  const [localItems, setLocalItems] = useState<ChecklistItem[]>(items);

  const handleToggle = (id: string) => {
    const updatedItems = localItems.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setLocalItems(updatedItems);
    const item = updatedItems.find(i => i.id === id);
    if (item) {
      onItemToggle?.(id, item.completed);
    }
  };

  const handleProofInput = (id: string, value: string) => {
    const updatedItems = localItems.map(item =>
      item.id === id ? { ...item, proofInput: value } : item
    );
    setLocalItems(updatedItems);
    onProofInput?.(id, value);
  };

  return (
    <footer
      className={cn(
        'w-full bg-white border-t border-foreground/10',
        'px-6 py-6',
        className
      )}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap gap-8">
          {localItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleToggle(item.id)}
                    className="peer sr-only"
                  />
                  <div
                    className={cn(
                      'w-5 h-5 border rounded-[4px] transition-all duration-150 ease-in-out',
                      'flex items-center justify-center',
                      item.completed
                        ? 'bg-accent border-accent'
                        : 'border-foreground/30 bg-white group-hover:border-foreground/50'
                    )}
                  >
                    {item.completed && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                </div>
                <span
                  className={cn(
                    'text-sm font-medium transition-all duration-150',
                    item.completed ? 'text-foreground' : 'text-foreground/60'
                  )}
                >
                  {item.label}
                </span>
              </label>

              {item.completed && (
                <input
                  type="text"
                  placeholder="Enter proof..."
                  value={item.proofInput || ''}
                  onChange={(e) => handleProofInput(item.id, e.target.value)}
                  className={cn(
                    'ml-8 px-3 py-1.5 text-sm',
                    'bg-background border border-foreground/20 rounded-[6px]',
                    'focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20',
                    'transition-all duration-150 ease-in-out',
                    'w-48'
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
