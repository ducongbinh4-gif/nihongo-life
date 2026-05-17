import { supabase } from "@/lib/supabase";

export async function getDashboardStats() {
  if (!supabase) {
    return {
      progressTotal: 0,
      vocabularyProgress: 0,
      kanjiProgress: 0,
      lessonProgress: 0,
      quizProgress: 0,
      vocabularyTotal: 0,
      kanjiTotal: 0,
      lessonTotal: 0,
      quizTotal: 0,
      recent: [],
    };
  }

  const [
    progressResult,
    vocabularyResult,
    kanjiResult,
    lessonResult,
    quizResult,
  ] = await Promise.all([
    supabase
      .from("user_progress")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("vocabulary_items")
      .select("id"),

    supabase
      .from("kanji_items")
      .select("id"),

    supabase
      .from("lesson_items")
      .select("id"),

    supabase
      .from("quiz_items")
      .select("id"),
  ]);

  if (progressResult.error) throw progressResult.error;
  if (vocabularyResult.error) throw vocabularyResult.error;
  if (kanjiResult.error) throw kanjiResult.error;
  if (lessonResult.error) throw lessonResult.error;
  if (quizResult.error) throw quizResult.error;

  const progress = progressResult.data || [];

  const vocabularyProgress = progress.filter(
    (item) => item.item_type === "vocabulary"
  ).length;

  const kanjiProgress = progress.filter(
    (item) => item.item_type === "kanji"
  ).length;

  const lessonProgress = progress.filter(
    (item) => item.item_type === "lesson"
  ).length;

  const quizProgress = progress.filter(
    (item) => item.item_type === "quiz"
  ).length;

  return {
    progressTotal: progress.length,

    vocabularyProgress,
    kanjiProgress,
    lessonProgress,
    quizProgress,

    vocabularyTotal: vocabularyResult.data?.length || 0,
    kanjiTotal: kanjiResult.data?.length || 0,
    lessonTotal: lessonResult.data?.length || 0,
    quizTotal: quizResult.data?.length || 0,

    recent: progress.slice(0, 8),
  };
}