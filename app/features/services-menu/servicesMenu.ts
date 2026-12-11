import { useSyncExternalStore } from "react";

// Izbornik usluga u headeru. Otvara ga gumb "Usluge" u navigaciji i gumb
// "Promijeni uslugu" na stranici usluge, pa je stanje zajedničko.

let open = false;
const listeners = new Set<() => void>();

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function setServicesMenu(next: boolean) {
  if (next === open) return;
  open = next;
  listeners.forEach((notify) => notify());
}

export function useServicesMenu() {
  return useSyncExternalStore(
    subscribe,
    () => open,
    () => false,
  );
}
