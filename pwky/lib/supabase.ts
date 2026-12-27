import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;
export type Match = { id: number; sport: string; home: string; away: string; home_score: number; away_score: number; stage: "group"|"knockout"; status: "upcoming"|"live"|"finished" };
