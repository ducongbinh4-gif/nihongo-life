import { supabase } from "@/lib/supabase";

export async function getLessons() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("lesson_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getLessonById(id: string) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("lesson_items")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}