import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="grid min-h-screen items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-20">
        <div>
          <span className="pill">🎌 Nihongo Life</span>

          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-tight text-sky-300 lg:text-7xl">
            Học tiếng Nhật thực tế cho cuộc sống tại Nhật
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Từ vựng, Kanji, bài giảng video, flashcard, luyện nghe và bài tập
            được sắp xếp theo lộ trình dễ học, dễ duy trì và dùng được trong
            đời sống hằng ngày.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary">
              Bắt đầu học ngay
            </Link>

            <Link href="/courses" className="btn-secondary">
              Xem lộ trình học
            </Link>
          </div>
        </div>

        <div className="card p-5">
          <div className="rounded-3xl bg-gradient-to-br from-sky-500/20 to-blue-700/20 p-6">
            <span className="pill">Mục tiêu hôm nay</span>

            <h2 className="mt-4 text-3xl font-black text-sky-300">
              10 phút để tiến bộ hơn hôm qua
            </h2>

            <p className="mt-3 text-slate-300">
              Học một chút mỗi ngày: 5 từ mới, 1 Kanji, 1 bài luyện nghe và một
              bài kiểm tra ngắn.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <b className="text-2xl">📘</b>
              <p className="mt-2 text-sm text-slate-300">
                Từ vựng theo chủ đề
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <b className="text-2xl">🈶</b>
              <p className="mt-2 text-sm text-slate-300">
                Kanji theo cấp độ
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <b className="text-2xl">🃏</b>
              <p className="mt-2 text-sm text-slate-300">
                Flashcard ôn tập
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <b className="text-2xl">🎧</b>
              <p className="mt-2 text-sm text-slate-300">
                Luyện nghe phát âm
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-20">
        <p className="font-black text-sky-300">Lộ trình học đề xuất</p>

        <h2 className="mt-2 text-4xl font-black text-sky-300">
          Chọn mục tiêu phù hợp với bạn
        </h2>

        <p className="mt-3 max-w-2xl text-slate-300">
          Bạn có thể học theo cấp độ JLPT, luyện giao tiếp đời sống hoặc học
          tiếng Nhật phục vụ công việc tại Nhật.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}