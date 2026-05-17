"use client";

import { getDashboardStats } from "@/lib/dashboard";
import { useEffect, useState } from "react";

type Stats = {
  progressTotal: number;
  vocabularyProgress: number;
  kanjiProgress: number;
  lessonProgress: number;
  quizProgress: number;
  vocabularyTotal: number;
  kanjiTotal: number;
  lessonTotal: number;
  quizTotal: number;
  recent: any[];
};

const defaultStats: Stats = {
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

function percent(done: number, total: number) {
  if (!total) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}

function ProgressCard({
  title,
  done,
  total,
  icon,
  description,
}: {
  title: string;
  done: number;
  total: number;
  icon: string;
  description: string;
}) {
  const p = percent(done, total);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-slate-500">{title}</p>

          <b className="text-3xl text-brand-navy">
            {done}/{total}
          </b>
        </div>

        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-2xl">
          {icon}
        </div>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-orange"
          style={{ width: `${p}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function getActivityLabel(type: string) {
  if (type === "vocabulary") return "Đã hoàn thành một từ vựng";
  if (type === "kanji") return "Đã hoàn thành một chữ Kanji";
  if (type === "lesson") return "Đã hoàn thành một bài giảng";
  if (type === "quiz") return "Đã hoàn thành một bài luyện tập";
  return "Đã hoàn thành một nội dung học";
}

export default function DashboardStats() {
  const [stats, setStats] = useState<Stats>(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="card mt-6 p-6">
        <p className="text-slate-500">Đang cập nhật tiến độ học tập...</p>
      </div>
    );
  }

  const totalContent =
    stats.vocabularyTotal +
    stats.kanjiTotal +
    stats.lessonTotal +
    stats.quizTotal;

  const totalPercent = percent(stats.progressTotal, totalContent);

  return (
    <>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <div className="card bg-gradient-to-br from-brand-blue to-brand-navy p-6 text-white">
          <p className="text-sm font-bold text-white/70">Tiến độ tổng</p>

          <b className="text-4xl">
            {stats.progressTotal}/{totalContent}
          </b>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-brand-orange"
              style={{ width: `${totalPercent}%` }}
            />
          </div>

          <p className="mt-2 text-sm font-bold text-white/70">
            Bạn đã hoàn thành {totalPercent}% nội dung học.
          </p>
        </div>

        <ProgressCard
          title="Từ vựng"
          done={stats.vocabularyProgress}
          total={stats.vocabularyTotal}
          icon="📘"
          description="Số từ bạn đã học xong."
        />

        <ProgressCard
          title="Kanji"
          done={stats.kanjiProgress}
          total={stats.kanjiTotal}
          icon="🈶"
          description="Số Kanji bạn đã ghi nhớ."
        />

        <ProgressCard
          title="Bài giảng"
          done={stats.lessonProgress}
          total={stats.lessonTotal}
          icon="▶️"
          description="Số bài giảng bạn đã hoàn thành."
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="card p-6">
          <h3 className="text-2xl font-black text-brand-navy">
            Lịch sử học gần đây
          </h3>

          <p className="mt-2 text-slate-500">
            Những nội dung bạn vừa hoàn thành sẽ được lưu lại tại đây.
          </p>

          <div className="mt-4 space-y-3">
            {stats.recent.length === 0 ? (
              <p className="text-slate-500">
                Chưa có lịch sử học. Hãy bắt đầu với một từ vựng, một Kanji hoặc
                một bài giảng ngắn.
              </p>
            ) : (
              stats.recent.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
                >
                  <div>
                    <p className="font-black text-brand-navy">
                      {getActivityLabel(item.item_type)}
                    </p>

                    <p className="text-sm text-slate-500">
                      Mã nội dung: {item.item_id}
                    </p>
                  </div>

                  <span className="pill">Hoàn thành</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-2xl font-black text-brand-navy">
            Mục tiêu hôm nay
          </h3>

          <p className="mt-2 text-slate-500">
            Học ít nhưng đều mỗi ngày sẽ giúp bạn nhớ lâu hơn.
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="font-black text-brand-navy">📘 Học 5 từ mới</p>
              <p className="text-sm text-slate-500">
                Tập trung vào từ vựng hay gặp trong đời sống.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="font-black text-brand-navy">🈶 Học 1 Kanji</p>
              <p className="text-sm text-slate-500">
                Ghi nhớ nghĩa, âm đọc và ví dụ.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="font-black text-brand-navy">▶️ Xem 1 bài giảng</p>
              <p className="text-sm text-slate-500">
                Hoàn thành một bài học ngắn trong ngày.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="font-black text-brand-navy">📝 Làm 1 bài luyện tập</p>
              <p className="text-sm text-slate-500">
                Kiểm tra lại kiến thức vừa học.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}