"use client";
import { useEffect, useState } from "react";

/**
 * Estado persistido SOLO en este navegador (localStorage). Nunca sale del dispositivo.
 * Si el almacenamiento falla (modo privado, cuota), la app sigue funcionando en memoria.
 */
export function useLocalState<T>(key: string, initial: T, validate: (v: unknown) => v is T): [T, (v: T) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [persisted, setPersisted] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (validate(parsed)) setValue(parsed);
      }
      setPersisted(true);
    } catch {
      setPersisted(false);
    }
  }, [key, validate]);

  const update = (v: T): void => {
    setValue(v);
    try {
      window.localStorage.setItem(key, JSON.stringify(v));
      setPersisted(true);
    } catch {
      setPersisted(false);
    }
  };

  return [value, update, persisted];
}
