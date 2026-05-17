"use client";

import AppShell from "@/components/AppShell";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-400/10 via-slate-900 to-blue-500/10 p-8">
        <span className="pill">🎌 Nihongo Life</span>

        <h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight text-sky-300">
          Học tiếng Nhật theo cách dễ duy trì mỗi ngày
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-slate-300">
          Từ vựng, Kanji, bài giảng, flashcard, luyện nghe và luyện phản xạ
          được thiết kế để giúp bạn sử dụng tiếng Nhật trong cuộc sống thật.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/lessons" className="btn-primary">
            Bắt đầu học
          </Link>

          <Link href="/flashcards" className="btn-secondary">
            Ôn tập nhanh
          </Link>
        </div>
      </section>

      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <article className="card p-6">
          <p className="text-sm font-bold text-slate-400">
            Hôm nay
          </p>

          <h3 className="mt-3 text-4xl font-black text-sky-300">
            15 phút
          </h3>

          <p className="mt-2 text-slate-400">
            Duy trì học đều sẽ giúp ghi nhớ tự nhiên hơn.
          </p>
        </article>

        <article className="card p-6">
          <p className="text-sm font-bold text-slate-400">
            Từ vựng đã học
          </p>

          <h3 className="mt-3 text-4xl font-black text-sky-300">
            128
          </h3>

          <p className="mt-2 text-slate-400">
            Những từ đã lưu sẽ xuất hiện lại trong flashcard.
          </p>
        </article>

        <article className="card p-6">
          <p className="text-sm font-bold text-slate-400">
            Chuỗi học tập
          </p>

          <h3 className="mt-3 text-4xl font-black text-sky-300">
            7 ngày
          </h3>

          <p className="mt-2 text-slate-400">
            Giữ nhịp học mỗi ngày để tăng phản xạ tiếng Nhật.
          </p>
        </article>

        <article className="card p-6">
          <p className="text-sm font-bold text-slate-400">
            Kỹ năng nổi bật
          </p>

          <h3 className="mt-3 text-3xl font-black text-sky-300">
            Kaiwa
          </h3>

          <p className="mt-2 text-slate-400">
            Luyện nghe và phản xạ giao tiếp đời sống.
          </p>
        </article>
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="card p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-400">
                Lộ trình học
              </p>

              <h2 className="mt-2 text-3xl font-black text-sky-300">
                Tiếp tục hành trình của bạn
              </h2>
            </div>

            <Link href="/courses" className="btn-secondary">
              Xem khóa học
            </Link>
          </div>

          <div className="mt-7 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="pill">N5</span>

                  <h3 className="mt-3 text-2xl font-black text-sky-300">
                    Giao tiếp cơ bản
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Chào hỏi, mua sắm, hỏi đường và hội thoại đời sống.
                  </p>
                </div>

                <p className="text-sm font-bold text-slate-400">
                  68%
                </p>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-sky-400 to-blue-500" />
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="pill">N4</span>

                  <h3 className="mt-3 text-2xl font-black text-sky-300">
                    Đọc hiểu cơ bản
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Luyện phản xạ đọc câu dài và hiểu nội dung.
                  </p>
                </div>

                <p className="text-sm font-bold text-slate-400">
                  32%
                </p>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[32%] rounded-full bg-gradient-to-r from-orange-400 to-pink-500" />
              </div>
            </div>
          </div>
        </section>

        <section className="card p-7">
          <p className="text-sm font-bold text-slate-400">
            Gợi ý hôm nay
          </p>

          <h2 className="mt-2 text-3xl font-black text-sky-300">
            Học nhanh trong 10 phút
          </h2>

          <div className="mt-6 space-y-4">
            <Link
              href="/flashcards"
              className="block rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
            >
              <p className="font-black text-sky-300">
                Flashcard ôn tập
              </p>

              <p className="mt-2 text-slate-400">
                Ghi nhớ nhanh bằng cách lật thẻ và nghe phát âm.
              </p>
            </Link>

            <Link
              href="/voice"
              className="block rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
            >
              <p className="font-black text-sky-300">
                Luyện nghe và shadowing
              </p>

              <p className="mt-2 text-slate-400">
                Nghe câu mẫu và luyện phản xạ nói tự nhiên hơn.
              </p>
            </Link>

            <Link
              href="/quiz"
              className="block rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
            >
              <p className="font-black text-sky-300">
                Kiểm tra nhanh
              </p>

              <p className="mt-2 text-slate-400">
                Ôn tập lại kiến thức đã học bằng bài luyện tập ngắn.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}