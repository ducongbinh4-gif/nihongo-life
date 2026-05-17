"use client";

import AppShell from "@/components/AppShell";
import MarkProgressButton from "@/components/MarkProgressButton";
import { getKanjiItems } from "@/lib/kanji";
import { useEffect, useState } from "react";

export default function KanjiPage() {
  const [kanjiItems, setKanjiItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadKanji() {
      try {
        const data = await getKanjiItems();
        setKanjiItems(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadKanji();
  }, []);

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">🈶 Kanji</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Kanji theo cấp độ
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Dữ liệu Kanji được đọc trực tiếp từ Supabase.
        </p>
      </section>

      {loading ? (
        <div className="mt-6">
          <p className="text-slate-500">Đang tải Kanji...</p>
        </div>
      ) : kanjiItems.length === 0 ? (
        <div className="card mt-6 p-6">
          <p className="text-slate-500">
            Chưa có Kanji nào. Hãy thêm ở trang admin.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {kanjiItems.map((item) => (
            <article key={item.id} className="card p-6">
              <h3 className="text-7xl font-black text-brand-navy">
                {item.kanji}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.level && <span className="pill">{item.level}</span>}
                {item.hanviet && <span className="pill">{item.hanviet}</span>}
                {item.stroke_count && (
                  <span className="pill">{item.stroke_count} nét</span>
                )}
              </div>

              <p className="mt-4 text-lg">
                <b>Nghĩa:</b> {item.meaning}
              </p>

              <p>
                <b>Onyomi:</b> {item.onyomi || "-"}
              </p>

              <p>
                <b>Kunyomi:</b> {item.kunyomi || "-"}
              </p>

              {item.example && (
                <div className="mt-4 border-l-4 border-brand-orange pl-3 text-slate-600">
                  <p>{item.example}</p>
                  <p>{item.translation}</p>
                </div>
              )}

              <div className="mt-5">
                <MarkProgressButton itemType="kanji" itemId={item.id} />
              </div>
            </article>
          ))}
        </div>
      )}
    </AppShell>
  );
}