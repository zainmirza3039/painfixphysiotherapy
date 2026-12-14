import { useCallback, useEffect, useRef, useState } from "react";
import {
  deleteAdminFormDraft,
  getAdminFormDraft,
  saveAdminFormDraft,
  type AdminDraftPayload,
} from "@/lib/admin-drafts.functions";

type DraftStatus = "loading" | "idle" | "saving" | "saved" | "restored" | "error";

export function useAdminFormDraft<T extends object>(
  key: string,
  value: T,
  onRestore: (draft: T) => void,
  enabled = true,
) {
  const restoreRef = useRef(onRestore);
  const valueRef = useRef(value);
  const baselineRef = useRef("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<Promise<void> | null>(null);
  const suspendedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<DraftStatus>("idle");

  useEffect(() => {
    restoreRef.current = onRestore;
  }, [onRestore]);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      setStatus("idle");
      return;
    }
    let active = true;
    suspendedRef.current = false;
    setReady(false);
    setStatus("loading");
    baselineRef.current = JSON.stringify(valueRef.current);
    void getAdminFormDraft({ data: { key } })
      .then((draft) => {
        if (!active) return;
        if (draft?.payload) {
          baselineRef.current = JSON.stringify(draft.payload);
          restoreRef.current(draft.payload as T);
          setStatus("restored");
        } else {
          setStatus("idle");
        }
        setReady(true);
      })
      .catch(() => {
        if (active) {
          setStatus("error");
          setReady(true);
        }
      });
    return () => {
      active = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [key, enabled]);

  useEffect(() => {
    if (!enabled || !ready || suspendedRef.current) return;
    const serialized = JSON.stringify(value);
    if (serialized === baselineRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStatus("saving");
      const payload = JSON.parse(serialized) as AdminDraftPayload;
      const pending = saveAdminFormDraft({ data: { key, payload } })
        .then(() => {
          if (!suspendedRef.current) {
            baselineRef.current = serialized;
            setStatus("saved");
          }
        })
        .catch(() => {
          if (!suspendedRef.current) setStatus("error");
        });
      pendingRef.current = pending;
    }, 700);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [key, value, enabled, ready]);

  const clearDraft = useCallback(
    async (nextValue?: T) => {
      suspendedRef.current = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      await pendingRef.current?.catch(() => undefined);
      try {
        await deleteAdminFormDraft({ data: { key } });
        baselineRef.current = JSON.stringify(nextValue ?? valueRef.current);
        setStatus("idle");
      } finally {
        suspendedRef.current = false;
      }
    },
    [key],
  );

  return { status, clearDraft };
}
