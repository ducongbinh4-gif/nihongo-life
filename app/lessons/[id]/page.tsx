"use client";

import AppShell from "@/components/AppShell";
import MarkProgressButton from "@/components/MarkProgressButton";
import { getLessonById } from "@/lib/lessons";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LessonDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLesson() {
      try {
        const data = await getLessonById(params.id);
        setLesson(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadLesson();
  }, [params.id]);

  return (
    <AppShell>
      {loading ? (
        <div className="card p-6">
          <p className="text-slate-500">
            Đang mở bài giảng cho bạn...
          </p>
        </div>
      ) : !lesson ? (
        <div className="card p-6">
          <p className="text-slate-500">
            Không tìm thấy bài giảng này.
          </p>

          <Link href="/lessons" className="btn-secondary mt-4">
            Quay lại danh sách bài giảng
          </Link>
        </div>
      ) : (
        <>
          <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
            <span className="pill">▶️ Bài giảng</span>

            <h2 className="mt-4 text-5xl font-black text-brand-navy">
              {lesson.title}
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600">
              {lesson.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {lesson.level && <span className="pill">{lesson.level}</span>}
              {lesson.topic && <span className="pill">{lesson.topic}</span>}
            </div>
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
            <div className="card overflow-hidden p-0">
              {lesson.video_url ? (
                <video
                  controls
                  className="aspect-video w-full bg-black"
                  poster={lesson.thumbnail_url || undefined}
                >
                  <source src={lesson.video_url} />
                </video>
              ) : (
                <div className="flex aspect-video items-center justify-center bg-slate-900 text-white">
                  Bài giảng này chưa có video.
                </div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-black text-brand-navy">
                  Nội dung bài học
                </h3>

                <p className="mt-3 text-slate-600">
                  {lesson.description ||
                    "Hãy xem video và ghi chú lại những từ vựng, mẫu câu quan trọng trong bài."}
                </p>
              </div>
            </div>

            <aside className="card h-fit p-6">
              <h3 className="text-xl font-black text-brand-navy">
                Hoàn thành bài học
              </h3>

              <p className="mt-2 text-slate-500">
                Sau khi xem xong video, hãy bấm hoàn thành để lưu tiến độ học
                của bạn.
              </p>

              <div className="mt-5">
                <MarkProgressButton
                  itemType="lesson"
                  itemId={lesson.id}
                />
              </div>

              <Link href="/lessons" className="btn-secondary mt-4 w-full">
                Quay lại bài giảng
              </Link>
            </aside>
          </div>
        </>
      )}
    </AppShell>
  );
}