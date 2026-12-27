import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isAdmin } from "../../../lib/auth";
import type { Data, Match } from "../../../lib/useData";
export const dynamic = "force-dynamic";
const file = path.join(process.cwd(), "data.json");
const read = (): Data => JSON.parse(fs.readFileSync(file, "utf8"));
export const GET = () => NextResponse.json({ ...read(), now: Date.now() });

export async function POST(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "Sign in again" }, { status: 401 });
  const b = await req.json();
  const d = read(); // read, change and write run without a pause, so taps don't overwrite each other
  const m = d.matches.find(x => x.id === b.id);
  if (b.action === "add") d.matches.push({ ...(b.match as Match), id: Math.max(0, ...d.matches.map(x => x.id)) + 1, home_score: 0, away_score: 0, status: "upcoming" });
  else if (b.action === "award") {
    const award = String(b.award ?? "").trim(), winner = String(b.winner ?? "").trim();
    if (!award) return NextResponse.json({ error: "Choose an award" }, { status: 400 });
    if (b.old && b.old !== award) delete d.awards[b.old];
    if (winner) d.awards[award] = winner; else delete d.awards[award];
  }
  else if (!m) return NextResponse.json({ error: "Match not found" }, { status: 404 });
  else if (b.action === "score" && (b.side === "home" || b.side === "away")) { const k = `${b.side as "home"|"away"}_score` as const; m[k] = Math.max(0, m[k] + (b.delta > 0 ? 1 : -1)); }
  else if (b.action === "status" && ["upcoming","live","finished"].includes(b.status)) {
    if (b.status === "live" && (m.status === "upcoming" || !m.startedAt)) m.startedAt = Date.now();
    if (b.status === "finished") m.endedAt = Date.now(); else delete m.endedAt;
    if (b.status === "upcoming") delete m.startedAt;
    m.status = b.status;
  }
  else if (b.action === "time" && (b.key === "startedAt" || b.key === "endedAt")) {
    const key = b.key as "startedAt" | "endedAt";
    if (typeof b.value === "number") m[key] = b.value; else delete m[key];
    if (m.startedAt && m.endedAt && m.endedAt < m.startedAt) return NextResponse.json({ error: "End time is before start time" }, { status: 400 });
  }
  else if (b.action === "delete") d.matches = d.matches.filter(x => x !== m);
  else return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  fs.writeFileSync(file + ".tmp", JSON.stringify(d, null, 2));
  fs.renameSync(file + ".tmp", file);
  return NextResponse.json({ ok: true });
}
