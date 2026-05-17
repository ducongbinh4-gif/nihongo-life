"use client";

import AppShell from "@/components/AppShell";
import FlashcardDeck from "@/components/FlashcardDeck";
import { getVocabulary } from "@/lib/vocabulary";
import { useEffect, useState } from "react";

export default function FlashcardsPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCards() {
      try {
        const data = await getVocabulary();
        setCards(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCards();
  }, []);

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">🃏 Ôn tập nhanh</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Ghi nhớ từ vựng bằng flashcard
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Lật thẻ để xem nghĩa, nghe phát âm tiếng Nhật và đánh dấu những từ
          bạn đã ghi nhớ.
        </p>
      </section>

      <div className="mt-6">
        {loading ? (
          <div className="card p-6">
            <p className="text-slate-500">
              Đang chuẩn bị thẻ ôn tập cho bạn...
            </p>
          </div>
        ) : (
          <FlashcardDeck cards={cards} />
        )}
      </div>
    </AppShell>
  );
}