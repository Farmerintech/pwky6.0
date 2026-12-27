"use client";
import { reveal } from "../lib/reveal";
import { useState } from "react";
import { motion } from "framer-motion";
import MatchTime from "./MatchTime";
import { useData, Match } from "../lib/useData";
import { teams, games } from "../lib/data";

function table(group: string, ms: Match[], sport: string) {
  return teams.filter(t => t.group === group).map(t => {
    const r = { name: t.name, P: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, GD: 0, PTS: 0 };
    ms.filter(m => m.sport === sport && m.stage !== "knockout" && m.status === "finished" && (m.home === t.name || m.away === t.name)).forEach(m => {
      const [f, a] = m.home === t.name ? [m.home_score, m.away_score] : [m.away_score, m.home_score];
      r.P++; r.GF += f; r.GA += a; r.GD = r.GF - r.GA;
      if (f > a) { r.W++; r.PTS += 3 } else if (f === a) { r.D++; r.PTS++ } else r.L++;
    });
    return r;
  }).sort((a, b) => b.PTS - a.PTS || b.GD - a.GD || b.GF - a.GF);
}
const cols = ["P","W","D","L","GF","GA","GD","PTS"] as const;

export default function Live() {
  const [sport, setSport] = useState("Football");
  const { matches: ms, offset, error } = useData();
  const order = { live: 0, upcoming: 1, finished: 2 };
  return <section id="scores" className="mx-auto max-w-5xl px-5 py-16">
    <h2 className="text-4xl font-extrabold">Live scores</h2>
    {!ms.length && <p className="mt-3 text-white/80">{error ? "Scores couldn’t load. Retrying shortly." : "No scores posted yet. They’ll show here as matches are added."}</p>}
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {[...ms].sort((a, b) => order[a.status] - order[b.status]).map((m, i) => <motion.div {...reveal(i)} layout key={m.id} className="rounded-2xl bg-white p-4 text-navy">
        <div className="flex justify-between text-sm"><span>{m.sport}</span>
          <span className={m.status === "live" ? "animate-pulse font-bold text-red-600" : "text-navy/60"}><MatchTime m={m} offset={offset} /></span></div>
        <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-3 font-bold">
          <span>{m.home}</span>
          <motion.span key={`${m.home_score}-${m.away_score}`} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="rounded-lg bg-sun px-3 text-2xl font-extrabold">{m.status === "upcoming" ? "vs" : `${m.home_score}-${m.away_score}`}</motion.span>
          <span className="text-right">{m.away}</span></div>
      </motion.div>)}
    </div>
    <div className="mt-10 flex flex-wrap gap-2">{games.filter(([n]) => n !== "Scrabble" && n !== "Draught").map(([n, i]) => <button key={n} aria-pressed={sport === n} onClick={() => setSport(n)} className={`rounded-full px-4 py-2 font-bold ${sport === n ? "bg-sun text-navy" : "bg-navy"}`}>{i} {n}</button>)}</div>
    {["A","B"].map(g => <motion.div {...reveal()} key={g} className="mt-10">
      <h3 className="text-2xl font-bold text-sun">{sport}, group {g}</h3>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-navy"><table className="w-full min-w-[520px] text-center">
        <thead className="text-white/60"><tr><th className="p-3 text-left">Team</th>{cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{table(g, ms, sport).map(r => <motion.tr layout key={r.name} className="border-t border-white/10"><td className="p-3 text-left font-bold">{r.name}</td>{cols.map(c => <td key={c}>{r[c]}</td>)}</motion.tr>)}</tbody>
      </table></div>
    </motion.div>)}
  </section>;
}
