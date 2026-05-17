import { supabase } from "@/lib/supabase";

export async function getQuizItems() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("quiz_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}