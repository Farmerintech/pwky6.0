"use client";
import { motion } from "framer-motion";
import MatchTime from "./MatchTime";
import { useData } from "../lib/useData";

export default function LiveBar() {
  const { matches, offset } = useData();
  const live = matches.filter(m => m.status === "live");
  return <aside aria-label="Playing now" className="fixed inset-x-0 bottom-0 z-30 border-t-4 border-sun bg-navy px-3 pt-2" style={{ paddingBottom: "max(.5rem, env(safe-area-inset-bottom))" }}>
    {!live.length ? <p className="text-center text-sm font-bold">No match is live right now</p> :
      <div className="mx-auto flex w-fit max-w-full gap-3 overflow-x-auto">{live.map(m => <a href="#scores" key={m.id} className="shrink-0 rounded-xl bg-white px-4 py-1.5 text-navy">
        <span className="flex items-center gap-2 text-xs"><span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />Live, {m.sport} <b className="text-red-600"><MatchTime m={m} offset={offset} /></b></span>
        <span className="flex items-center gap-2 font-bold">{m.home}
          <motion.span key={`${m.home_score}-${m.away_score}`} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="rounded bg-sun px-2 text-lg font-extrabold">{m.home_score}-{m.away_score}</motion.span>
          {m.away}</span>
      </a>)}</div>}
  </aside>;
}
