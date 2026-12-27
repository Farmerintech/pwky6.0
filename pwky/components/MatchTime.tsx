"use client";
import { useEffect, useState } from "react";
import type { Match } from "../lib/useData";

export const clock = (t: number) => new Date(t).toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" });

export default function MatchTime({ m, offset }: { m: Match; offset: number }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!m.startedAt) return <>{m.status}</>;
  if (m.status === "upcoming") return <>starts {clock(m.startedAt)}</>;
  if (m.status === "finished") return <>finished, {clock(m.startedAt)}{m.endedAt ? ` to ${clock(m.endedAt)}` : ""}</>;
  const mins = Math.floor((now + offset - m.startedAt) / 60000);
  return <>{mins < 0 ? `starts ${clock(m.startedAt)}` : `${mins + 1}′`}</>;
}
