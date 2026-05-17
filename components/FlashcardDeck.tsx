"use client";

import { markProgress } from "@/lib/progress";
import { speakJapanese } from "@/lib/speech";
import { useState } from "react";

export default function FlashcardDeck({ cards }: { cards: any[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const card = cards[index];

  if (!cards.length) {
    return (
      <div className="card p-6">
        <p className="text-slate-300">
          Hiện chưa có thẻ ôn tập. Khi có từ vựng mới, flashcard sẽ tự động
          xuất hiện tại đây.
        </p>
      </div>
    );
  }

  async function saveProgress() {
    try {
      setSaving(true);
      setMessage("");

      await markProgress("vocabulary", card.id);

      setSaved(true);
      setMessage("Tuyệt vời! Từ này đã được lưu vào tiến độ học tập ✅");
    } catch (error: any) {
      const errorMessage = error?.message || "";

      if (errorMessage.includes("duplicate key value violates unique constraint")) {
        setSaved(true);
        setMessage("Bạn đã ghi nhớ từ này trước đó rồi ✅");
      } else {
        setMessage("Chưa thể lưu tiến độ. Vui lòng thử lại.");
      }
    } finally {
      setSaving(false);
    }
  }

  function nextCard() {
    setIndex((prev) => (prev + 1) % cards.length);
    setFlipped(false);
    setSaved(false);
    setSaving(false);
    setMessage("");
  }

  function prevCard() {
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
    setFlipped(false);
    setSaved(false);
    setSaving(false);
    setMessage("");
  }

  function playAudio() {
    if (card.audio_url) {
      const audio = new Audio(card.audio_url);
      audio.play();
      return;
    }

    speakJapanese(card.japanese);
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-400">
            Flashcard {index + 1}/{cards.length}
          </p>

          <div className="mt-2 h-2 w-36 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500"
              style={{ width: `${((index + 1) / cards.length) * 100}%` }}
            />
          </div>
        </div>

        <button onClick={playAudio} className="btn-secondary w-auto">
          🎧 Nghe
        </button>
      </div>

      {message && (
        <div
          className={`mb-4 rounded-2xl p-4 text-sm font-bold ${
            saved
              ? "bg-green-500/10 text-green-300"
              : "bg-red-500/10 text-red-300"
          }`}
        >
          {message}
        </div>
      )}

      <button
        onClick={() => setFlipped(!flipped)}
        className="card min-h-[400px] w-full overflow-hidden p-0 text-left transition active:scale-[0.98]"
      >
        {!flipped ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
            {card.image_url && (
              <img
                src={card.image_url}
                alt={card.japanese}
                className="mb-6 h-44 w-full rounded-3xl object-cover"
              />
            )}

            <span className="pill">{card.level || "Từ vựng"}</span>

            <h2 className="mt-6 text-7xl font-black text-sky-300">
              {card.japanese}
            </h2>

            <p className="mt-3 text-xl font-bold text-slate-300">
              {card.hiragana}
            </p>

            <p className="mt-8 text-sm font-bold text-sky-300">
              Chạm vào thẻ để xem nghĩa
            </p>
          </div>
        ) : (
          <div className="flex min-h-[400px] flex-col justify-center p-8">
            <span className="pill w-fit">Nghĩa tiếng Việt</span>

            <h3 className="mt-5 text-4xl font-black text-sky-300">
              {card.vietnamese}
            </h3>

            {card.example && (
              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="font-bold text-sky-200">{card.example}</p>

                {card.translation && (
                  <p className="mt-2 text-slate-300">{card.translation}</p>
                )}
              </div>
            )}

            <p className="mt-8 text-sm font-bold text-sky-300">
              Chạm để quay lại mặt trước
            </p>
          </div>
        )}
      </button>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button onClick={prevCard} className="btn-secondary">
          ← Thẻ trước
        </button>

        <button onClick={nextCard} className="btn-primary">
          Thẻ tiếp theo →
        </button>
      </div>

      <button
        onClick={saveProgress}
        disabled={saved || saving}
        className={saved ? "btn-secondary mt-3 w-full" : "btn-primary mt-3 w-full"}
      >
        {saving
          ? "Đang lưu..."
          : saved
          ? "Đã ghi nhớ ✅"
          : "Tôi đã nhớ từ này"}
      </button>
    </div>
  );
}