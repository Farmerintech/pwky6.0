"use client";
import { useCallback, useEffect, useState } from "react";
export type Match = { id: number; sport: string; stage: "group"|"knockout"; home: string; away: string; home_score: number; away_score: number; startedAt?: number; endedAt?: number; status: "upcoming"|"live"|"finished" };
export type Data = { matches: Match[]; awards: Record<string, string> };
export function useData() {
  const [data, setData] = useState<Data>({ matches: [], awards: {} });
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    try { const r = await fetch("/api/data", { cache: "no-store" }); if (!r.ok) throw 0; const d = await r.json(); setOffset(d.now - Date.now()); setData(d); setError(false); }
    catch { setError(true); }
  }, []);
  useEffect(() => { load(); const t = setInterval(load, 3000); return () => clearInterval(t); }, [load]);
  return { ...data, offset, error, load };
}
