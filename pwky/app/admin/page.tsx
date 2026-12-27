"use client";
import { useEffect, useState } from "react";
import MatchTime from "../../components/MatchTime";
import { useData, Match } from "../../lib/useData";
import { teams, games, awards, champions } from "../../lib/data";

const box = "rounded-lg border border-navy/20 bg-white px-3 py-2 text-navy";
const btn = "rounded-lg bg-sun px-4 py-2 font-bold text-navy disabled:opacity-40";

export default function Admin() {
  const [admin, setAdmin] = useState(false);
  const [msg, setMsg] = useState("");
  const [user, setUser] = useState(""), [pass, setPass] = useState("");
  const { matches: ms, awards: won, offset, load } = useData();
  const [aw, setAw] = useState({ award: "", winner: "", old: "" });
  const [f, setF] = useState({ sport: "Football", stage: "group", home: "", away: "" });

  useEffect(() => { fetch("/api/login").then(r => r.json()).then(r => setAdmin(r.admin)); }, []);
  const send = async (body: object) => {
    try {
      const r = await fetch("/api/data", { method: "POST", body: JSON.stringify(body) });
      setMsg(r.ok ? "Saved" : `Not saved: ${(await r.json()).error}`);
      if (r.status === 401) setAdmin(false);
    } catch { setMsg("Not saved. Check the connection."); }
    await load();
  };

  if (!admin) return <main className="mx-auto max-w-sm px-5 py-20">
    <h1 className="text-3xl font-extrabold">Admin sign in</h1>
    <form className="mt-6 grid gap-3" onSubmit={async e => { e.preventDefault(); const r = await fetch("/api/login", { method: "POST", body: JSON.stringify({ user, pass }) }); setAdmin(r.ok); setMsg(r.ok ? "" : "Wrong username or password"); }}>
      <input className={box} placeholder="Username" required autoCapitalize="none" value={user} onChange={e => setUser(e.target.value)} />
      <input className={box} type="password" placeholder="Password" required value={pass} onChange={e => setPass(e.target.value)} />
      <button className={btn}>Sign in</button>
    </form><p role="status" className="mt-3">{msg}</p>
  </main>;

  const side = (k: "home" | "away", label: string) =>
    <select className={box} required value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })}><option value="">{label}</option>{teams.map(t => <option key={t.name}>{t.name}</option>)}</select>;

  return <main className="mx-auto max-w-3xl px-4 py-8">
    <div className="flex items-center justify-between"><h1 className="text-3xl font-extrabold">PWKY admin</h1>
      <button className={btn} onClick={async () => { await fetch("/api/login", { method: "DELETE" }); setAdmin(false); }}>Sign out</button></div>
    <p role="status" className="sticky top-0 bg-blue py-2 font-bold text-sun">{msg}</p>

    <form className="grid gap-2 rounded-2xl bg-navy p-4 sm:grid-cols-2" onSubmit={e => { e.preventDefault(); if (f.home === f.away) return setMsg("Pick two different sides."); send({ action: "add", match: f }); setF({ ...f, home: "", away: "" }); }}>
      <select className={box} value={f.sport} onChange={e => setF({ ...f, sport: e.target.value, home: "", away: "" })}>{games.filter(([n]) => n !== "Scrabble").map(([n]) => <option key={n}>{n}</option>)}</select>
      <select className={box} value={f.stage} onChange={e => setF({ ...f, stage: e.target.value })}><option value="group">Group stage</option><option value="knockout">Knockout or final</option></select>
      {side("home", "First side")}{side("away", "Second side")}
      <button className={`${btn} sm:col-span-2`}>Add match</button>
    </form>

    {ms.map(m => <div key={m.id} className="mt-3 rounded-2xl bg-white p-4 text-navy">
      <p className="text-sm">{m.sport}, {m.stage}: <b><MatchTime m={m} offset={offset} /></b></p>
      <div className="mt-2 flex flex-wrap gap-3">
        {(["startedAt", "endedAt"] as const).map(key => { const t = m[key], v = t ? new Date(t).toTimeString().slice(0, 5) : ""; return <label key={key} className="text-sm">{key === "startedAt" ? "Start time " : "End time "}
          <input key={v} type="time" className={box} defaultValue={v} onBlur={e => { const n = e.target.value; if (n === v) return; const [h, min] = n.split(":").map(Number); send({ action: "time", id: m.id, key, value: n ? new Date(t ?? Date.now()).setHours(h, min, 0, 0) : null }); }} /></label>; })}
        {m.status !== "finished" && <button className={btn} onClick={() => send({ action: "status", id: m.id, status: m.status === "live" ? "finished" : "live" })}>{m.status === "live" ? "End match" : "Start match"}</button>}
      </div>
      {(["home", "away"] as const).map(s => { const k = `${s}_score` as const; return <div key={s} className="mt-2 flex items-center gap-2">
        <b className="flex-1">{m[s]}</b>
        <button aria-label={`Minus one for ${m[s]}`} className={btn} disabled={!m[k]} onClick={() => send({ action: "score", id: m.id, side: s, delta: -1 })}>−</button>
        <span className="w-8 text-center text-2xl font-extrabold">{m[k]}</span>
        <button aria-label={`Add one for ${m[s]}`} className={btn} onClick={() => send({ action: "score", id: m.id, side: s, delta: 1 })}>+</button>
      </div>; })}
      <div className="mt-3 flex justify-between">
        <select aria-label="Match status" className={box} value={m.status} onChange={e => send({ action: "status", id: m.id, status: e.target.value })}><option>upcoming</option><option>live</option><option>finished</option></select>
        <button className="text-red-600" onClick={() => confirm(`Delete ${m.home} v ${m.away}?`) && send({ action: "delete", id: m.id })}>Delete</button>
      </div>
    </div>)}

    <h2 className="mt-10 text-2xl font-extrabold">Winning teams and awardees</h2>
    <form className="mt-3 grid gap-2 rounded-2xl bg-navy p-4" onSubmit={async e => { e.preventDefault(); await send({ action: "award", ...aw }); setAw({ award: "", winner: "", old: "" }); }}>
      <input list="types" className={box} required placeholder="Award type (pick or type)" value={aw.award} onChange={e => setAw({ ...aw, award: e.target.value })} />
      <datalist id="types">{[...champions, ...awards].map(a => <option key={a} value={a} />)}</datalist>
      <input className={box} required placeholder="Name of winner or team" value={aw.winner} onChange={e => setAw({ ...aw, winner: e.target.value })} />
      <button className={btn}>{aw.old ? "Save changes" : "Add winner"}</button>
      {aw.old && <button type="button" onClick={() => setAw({ award: "", winner: "", old: "" })}>Cancel edit</button>}
    </form>
    {Object.entries(won).map(([award, winner]) => <div key={award} className="mt-2 flex items-center gap-3 rounded-2xl bg-white p-3 text-navy">
      <p className="flex-1">{award}<b className="block">{winner}</b></p>
      <button className={btn} onClick={() => setAw({ award, winner, old: award })}>Edit</button>
      <button className="text-red-600" onClick={() => confirm(`Delete ${winner} from ${award}?`) && send({ action: "award", award, winner: "" })}>Delete</button>
    </div>)}
  </main>;
}
