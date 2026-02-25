import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a step indicator string
 */
export function formatStep(current: number, total: number): string {
  return `Step ${current} / ${total}`;
}

/**
 * Check if all items in a checklist are completed
 */
export function isChecklistComplete(items: { completed: boolean }[]): boolean {
  return items.every(item => item.completed);
}
