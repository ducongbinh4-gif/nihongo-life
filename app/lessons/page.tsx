"use client";

import AppShell from "@/components/AppShell";
import { getLessons } from "@/lib/lessons";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LessonsPage() {
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLessons() {
      try {
        const data = await getLessons();
        setLessons(data);
      } finally {
        setLoading(false);
      }
    }

    loadLessons();
  }, []);

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">🎥 Bài giảng</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Học qua video ngắn dễ hiểu
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Các bài học được chia theo chủ đề giao tiếp và tình huống thực tế tại
          Nhật.
        </p>
      </section>

      {loading ? (
        <div className="card mt-6 p-6">
          <p className="text-slate-300">Đang tải bài giảng...</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.id}`}
              className="card overflow-hidden transition hover:-translate-y-1"
            >
              {lesson.thumbnail_url ? (
                <img
                  src={lesson.thumbnail_url}
                  alt={lesson.title}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-gradient-to-br from-sky-500/20 to-blue-700/20">
                  <span className="text-5xl">🎥</span>
                </div>
              )}

              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {lesson.level && (
                    <span className="pill">{lesson.level}</span>
                  )}

                  {lesson.topic && (
                    <span className="pill">{lesson.topic}</span>
                  )}
                </div>

                <h3 className="mt-4 text-2xl font-black text-sky-300">
                  {lesson.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-slate-300">
                  {lesson.description}
                </p>

                <div className="mt-5">
                  <span className="btn-primary w-full">
                    Xem bài giảng
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  );
}