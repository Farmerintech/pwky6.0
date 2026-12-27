import { createHash } from "crypto";
import { cookies } from "next/headers";
export const USER = process.env.ADMIN_USER || "farmerintech";
export const PASS = process.env.ADMIN_PASS || "86563137@FG";
export const token = createHash("sha256").update(`pwky:${USER}:${PASS}`).digest("hex");
export const isAdmin = () => cookies().get("pwky")?.value === token;
