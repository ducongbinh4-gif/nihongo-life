import { supabase } from "@/lib/supabase";

export async function getKanjiItems() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("kanji_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}