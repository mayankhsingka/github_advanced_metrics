import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Standard className helper: clsx for conditional classes, tailwind-merge to
 * resolve duplicate utility conflicts (e.g. `px-2 px-4` → `px-4`).
 *
 * Used throughout the `src/components/ui/` primitives.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
