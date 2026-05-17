"use client";

import AppShell from "@/components/AppShell";
import MarkProgressButton from "@/components/MarkProgressButton";
import VocabularyFilters from "@/components/VocabularyFilters";
import { getVocabulary } from "@/lib/vocabulary";
import { useEffect, useMemo, useState } from "react";

export default function VocabularyPage() {
  const [vocabulary, setVocabulary] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [topic, setTopic] = useState("all");

  useEffect(() => {
    async function loadVocabulary() {
      try {
        const data = await getVocabulary();
        setVocabulary(data);
      } finally {
        setLoading(false);
      }
    }

    loadVocabulary();
  }, []);

  const topics = useMemo(() => {
    const list = vocabulary.map((item) => item.topic).filter(Boolean);
    return Array.from(new Set(list));
  }, [vocabulary]);

  const filteredVocabulary = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return vocabulary.filter((item) => {
      const matchSearch =
        !keyword ||
        item.japanese?.toLowerCase().includes(keyword) ||
        item.hiragana?.toLowerCase().includes(keyword) ||
        item.vietnamese?.toLowerCase().includes(keyword) ||
        item.example?.toLowerCase().includes(keyword);

      const matchLevel = level === "all" || item.level === level;
      const matchTopic = topic === "all" || item.topic === topic;

      return matchSearch && matchLevel && matchTopic;
    });
  }, [vocabulary, search, level, topic]);

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">📘 Từ vựng</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Học từ vựng theo chủ đề
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Tìm từ cần học, nghe phát âm, xem ví dụ và lưu lại những từ bạn đã ghi
          nhớ.
        </p>
      </section>

      <VocabularyFilters
        search={search}
        setSearch={setSearch}
        level={level}
        setLevel={setLevel}
        topic={topic}
        setTopic={setTopic}
        topics={topics}
      />

      {loading ? (
        <div className="card mt-6 p-6">
          <p className="text-slate-300">Đang chuẩn bị danh sách từ vựng...</p>
        </div>
      ) : filteredVocabulary.length === 0 ? (
        <div className="card mt-6 p-6">
          <p className="text-slate-300">
            Chưa tìm thấy từ phù hợp. Hãy thử đổi từ khóa hoặc bộ lọc.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 flex items-center justify-between">
            <p className="font-bold text-slate-400">
              {filteredVocabulary.length} từ đang hiển thị
            </p>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredVocabulary.map((v) => (
              <article key={v.id} className="card overflow-hidden p-0">
                {v.image_url ? (
                  <img
                    src={v.image_url}
                    alt={v.japanese}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-sky-500/20 to-blue-700/20">
                    <span className="text-6xl font-black text-sky-300">
                      {v.japanese}
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {v.level && <span className="pill">{v.level}</span>}
                    {v.topic && <span className="pill">{v.topic}</span>}
                  </div>

                  <h3 className="mt-4 text-4xl font-black text-sky-300">
                    {v.japanese}
                  </h3>

                  <p className="font-bold text-slate-300">{v.hiragana}</p>

                  <p className="mt-4 text-lg text-slate-200">
                    <b>Nghĩa:</b> {v.vietnamese}
                  </p>

                  {(v.example || v.translation) && (
                    <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
                      {v.example && (
                        <p className="font-bold text-sky-200">{v.example}</p>
                      )}

                      {v.translation && (
                        <p className="mt-1 text-slate-300">
                          {v.translation}
                        </p>
                      )}
                    </div>
                  )}

                  {v.audio_url && (
                    <audio controls className="mt-4 w-full">
                      <source src={v.audio_url} />
                    </audio>
                  )}

                  <div className="mt-5">
                    <MarkProgressButton
                      itemType="vocabulary"
                      itemId={v.id}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </AppShell>
  );
}