"use client";

import AppShell from "@/components/AppShell";
import { speakJapanese } from "@/lib/speech";
import { useState } from "react";

export default function VoicePage() {
  const [text, setText] = useState(
    "体調が悪いので、今日は休ませていただけますか。"
  );

  function playVoice() {
    speakJapanese(text);
  }

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">🎧 Luyện phát âm</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Nghe và luyện nói tiếng Nhật
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Nhập một câu tiếng Nhật, nghe cách phát âm và luyện nói theo để cải
          thiện phản xạ giao tiếp hằng ngày.
        </p>
      </section>

      <div className="card mt-6 max-w-4xl p-8">
        <h3 className="text-2xl font-black text-brand-navy">
          Câu luyện tập hôm nay
        </h3>

        <p className="mt-2 text-slate-500">
          Bạn có thể thay đổi câu bên dưới bằng câu muốn luyện nghe hoặc luyện
          nói.
        </p>

        <textarea
          className="mt-5 min-h-[180px] rounded-3xl border border-slate-200 p-5 text-lg font-bold"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={playVoice} className="btn-primary">
            Nghe phát âm
          </button>
        </div>

        <div className="mt-6 rounded-3xl bg-slate-50 p-5">
          <h4 className="font-black text-brand-navy">
            Gợi ý cách luyện
          </h4>

          <p className="mt-2 text-slate-500">
            Nghe 1 lần để nắm nhịp điệu, nghe lần 2 và đọc theo, sau đó tự nói
            lại mà không nhìn chữ.
          </p>
        </div>
      </div>
    </AppShell>
  );
}