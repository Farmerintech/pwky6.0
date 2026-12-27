import { NextResponse } from "next/server";
import { USER, PASS, token, isAdmin } from "../../../lib/auth";
export const dynamic = "force-dynamic";
export const GET = () => NextResponse.json({ admin: isAdmin() });
export async function POST(req: Request) {
  const { user, pass } = await req.json();
  if (user !== USER || pass !== PASS) return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });
  const res = NextResponse.json({ admin: true });
  res.cookies.set("pwky", token, { httpOnly: true, sameSite: "strict", path: "/", maxAge: 86400 });
  return res;
}
export function DELETE() { const res = NextResponse.json({ admin: false }); res.cookies.delete("pwky"); return res; }
