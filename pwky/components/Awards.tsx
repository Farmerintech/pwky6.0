"use client";
import { reveal } from "../lib/reveal";
import { motion } from "framer-motion";
import { useData } from "../lib/useData";
import { awards, champions } from "../lib/data";

export default function Winners() {
  const { awards: won } = useData();
  const cards = (list: string[]) => <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map((a, i) => <motion.li {...reveal(i)} key={a} className="rounded-2xl bg-white p-4 text-navy">
    <p className="font-semibold">🏆 {a}</p>
    {won[a] ? <motion.p key={won[a]} initial={{ scale: .6 }} animate={{ scale: 1 }} className="mt-2 rounded-lg bg-sun px-3 py-1 text-xl font-extrabold">{won[a]}</motion.p>
      : <p className="mt-2 text-navy/60">To be announced</p>}
  </motion.li>)}</ul>;
  return <section id="winners" className="bg-navy px-5 py-16"><div className="mx-auto max-w-5xl">
    <h2 className="text-4xl font-extrabold">Winners</h2>
    <h3 className="mt-8 text-2xl font-bold text-sun">Winning teams</h3>{cards(champions)}
    <h3 className="mt-10 text-2xl font-bold text-sun">Awardees</h3>{cards([...awards, ...Object.keys(won).filter(k => !awards.includes(k) && !champions.includes(k))])}
  </div></section>;
}
