import { supabase } from "@/lib/supabase";

export async function getVocabulary() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("vocabulary_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}