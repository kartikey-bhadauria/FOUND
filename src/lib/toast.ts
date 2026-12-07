import { useSyncExternalStore } from "react";

export type ToastMsg = { id: number; text: string };
let toasts: ToastMsg[] = [];
let n = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());

export function toast(text: string) {
  const id = ++n;
  toasts = [...toasts, { id, text }];
  emit();
  setTimeout(() => { toasts = toasts.filter((t) => t.id !== id); emit(); }, 2600);
}
const EMPTY: ToastMsg[] = [];
export function useToasts(): ToastMsg[] {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => toasts, () => EMPTY);
}

/** Id of the item just posted, so the feed can give it an entrance. */
export const justPosted: { id: string | null } = { id: null };
