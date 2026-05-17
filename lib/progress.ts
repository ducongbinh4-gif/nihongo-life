import { supabase } from "@/lib/supabase";

export async function markProgress(itemType: string, itemId: string) {
  if (!supabase) {
    throw new Error("Supabase chưa được cấu hình");
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    throw new Error("Bạn chưa đăng nhập");
  }

  const { error } = await supabase.from("user_progress").upsert({
    user_id: userData.user.id,
    item_type: itemType,
    item_id: itemId,
    completed: true,
  });

  if (error) {
    throw error;
  }

  return true;
}

export async function getMyProgress() {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("user_progress")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}
