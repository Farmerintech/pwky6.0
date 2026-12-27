"use client";
import { reveal } from "../lib/reveal";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../components/ui/dialog";
import Awards from "../components/Awards";
import LiveBar from "../components/LiveBar";
import Live from "../components/Live";
import { teams, games, scrabble, Team } from "../lib/data";

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [team, setTeam] = useState<Team | null>(null);
  return <MotionConfig reducedMotion="user"><main>
    <nav className="sticky top-0 z-30 border-b border-white/15 bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 py-2 text-sm font-bold">
        <a href="#top" aria-label="PWKY 6.0 home" className="mr-auto flex items-center gap-2 text-lg font-extrabold text-sun">
          <img src="/icon.svg" alt="" className="h-10 w-10 rounded-full" />
          <span>PWKY 6.0</span>
        </a>
        <button type="button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)} className="h-9 w-9 rounded-lg text-2xl sm:hidden">{menu ? "×" : "☰"}</button>
        <div className={`${menu ? "flex" : "hidden"} w-full flex-col py-1 sm:flex sm:w-auto sm:flex-row sm:gap-4 sm:py-0`}>
          {[["games","Games"],["teams","Teams"],["scores","Scores"],["winners","Winners"]].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="rounded-lg px-2 py-2 hover:bg-white/15 sm:py-1">{label}</a>)}
        </div>
      </div>
    </nav>
    <header id="top" className="relative overflow-hidden px-5 pt-10 text-center">
      <p className="font-bold">Play With Kwara Youths</p>
      <h1 className="mt-8 text-3xl font-bold sm:text-5xl">PWKY 6.0 is happening</h1>
      <motion.p initial={{ scale: .3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: .5 }} className="text-[27vw] font-extrabold leading-none tracking-tighter text-sun lg:text-[18rem]">today.</motion.p>
      <p className="mx-auto mt-8 w-fit rounded-full bg-white px-6 py-3 font-bold text-navy">27 December 2026, 11am to 7pm<br />Play Sports Arena, University of Ilorin Road, Tanke</p>
      <a href="#scores" className="mt-6 inline-block rounded-full bg-sun px-8 py-3 font-extrabold text-navy">See live scores</a>
      <div className="h-12" />
    </header>

    <section id="games" className="pitch relative flex min-h-[90vh] items-center overflow-hidden px-5 py-20">
      <div aria-hidden className="pointer-events-none absolute inset-4 border-2 border-white/60">
        <div className="absolute left-0 right-0 top-1/2 border-t-2 border-white/60" />
        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/60" />
        <div className="absolute left-1/2 top-0 h-24 w-1/2 -translate-x-1/2 border-2 border-t-0 border-white/60" />
        <div className="absolute bottom-0 left-1/2 h-24 w-1/2 -translate-x-1/2 border-2 border-b-0 border-white/60" />
      </div>
      {["⚽","🏓","🎲","♟️","🔤","⚽","🏆","🎉"].map((e, i) => <motion.span key={i} aria-hidden className="pointer-events-none absolute text-4xl"
        style={{ left: `${6 + (i % 4) * 27}%`, top: i < 4 ? `${7 + (i % 2) * 8}%` : `${78 + (i % 2) * 8}%` }}
        animate={{ y: [0, -30, 0], x: [0, i % 2 ? 24 : -18, 0], rotate: [0, i % 2 ? 360 : -360] }}
        transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * .3 }}>{e}</motion.span>)}
      <div className="relative mx-auto w-full max-w-5xl text-center">
        <h2 className="text-4xl font-extrabold drop-shadow sm:text-6xl">Featured games</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">{games.map(([n, i], k) => <motion.div key={n} initial={{ opacity: 0, scale: .4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * .1, type: "spring" }} whileHover={{ y: -10, rotate: -4 }} className="w-36 rounded-2xl bg-white p-5 font-bold text-navy shadow-xl"><div className="text-5xl">{i}</div>{n}</motion.div>)}</div>
      </div>
    </section>

    <section id="teams" className="bg-navy px-5 py-16"><div className="mx-auto max-w-5xl">
      <h2 className="text-4xl font-extrabold">Teams</h2><p className="mt-2 text-white/70">Tap a team to see its line-up.</p>
      {["A","B"].map(g => <div key={g}><h3 className="mt-8 text-2xl font-bold text-sun">Group {g}</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{teams.filter(t => t.group === g).map((t, i) =>
          <motion.button {...reveal(i)} key={t.name} onClick={() => setTeam(t)} whileHover={{ scale: 1.05 }} whileTap={{ scale: .96 }} style={{ background: t.color, color: t.ink }} className="h-36 rounded-2xl border-2 border-white/20 p-4 text-left">
            <span className="block text-xl font-extrabold leading-tight">Team {t.name}</span><span className="text-sm">{t.players.length} players listed</span>
          </motion.button>)}</div></div>)}
    </div></section>

    <Live />

    <Awards />

    <section className="bg-white px-5 py-16 text-navy"><div className="mx-auto max-w-3xl">
      <div><h2 className="text-3xl font-extrabold">Scrabble schedule</h2><p className="mt-2">5 games, 20 minutes per player</p>
        <ol className="mt-4 divide-y">{scrabble.map(([h, n], i) => <motion.li {...reveal(i)} key={h} className="flex gap-6 py-3"><b className="w-36 shrink-0">{h}</b>{n}</motion.li>)}</ol><p className="mt-3 font-bold">Then the final standing is announced and published.</p></div>
    </div></section>
    <footer className="p-8 text-center">@PWKY_Sports on Threads. @Play With Kwara Youths on Facebook.</footer>
    <div className="h-24" />
    <LiveBar />

    <Dialog open={!!team} onOpenChange={o => !o && setTeam(null)}>
      {team && <DialogContent>
        <div style={{ background: team.color, color: team.ink }} className="p-6"><DialogTitle className="text-3xl font-extrabold">Team {team.name}</DialogTitle><DialogDescription>Group {team.group} line-up</DialogDescription></div>
        <ul className="grid gap-x-4 p-5 sm:grid-cols-2">{team.players.map((p, i) => <motion.li key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .025 }} className="flex items-center gap-3 py-1.5">
          <b style={{ background: team.color, color: team.ink }} className="w-10 rounded-lg text-center">{p.no}</b>{p.name}</motion.li>)}</ul>
      </DialogContent>}
    </Dialog>
  </main></MotionConfig>;
}
