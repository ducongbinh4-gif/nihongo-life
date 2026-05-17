import AppShell from "@/components/AppShell";
import { courses } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function CourseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) notFound();

  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-blue to-brand-navy p-8 text-white">
        <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-black">
          {course.level}
        </span>

        <h2 className="mt-4 text-5xl font-black">
          {course.title}
        </h2>

        <p className="mt-3 max-w-2xl text-white/80">
          {course.desc}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/lessons" className="btn-secondary">
            Xem bài giảng
          </Link>

          <Link href="/vocabulary" className="btn-secondary">
            Học từ vựng
          </Link>

          <Link href="/quiz" className="btn-secondary">
            Làm bài luyện tập
          </Link>
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card p-6">
          <h3 className="text-xl font-black text-brand-navy">
            1. Học bài giảng ngắn
          </h3>

          <p className="mt-2 text-slate-500">
            Xem video theo chủ đề để nắm nội dung chính trước khi luyện tập.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-xl font-black text-brand-navy">
            2. Ghi nhớ từ vựng và Kanji
          </h3>

          <p className="mt-2 text-slate-500">
            Học qua ví dụ, hình ảnh, audio và đánh dấu tiến độ sau khi hoàn
            thành.
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-xl font-black text-brand-navy">
            3. Làm bài luyện tập
          </h3>

          <p className="mt-2 text-slate-500">
            Kiểm tra lại kiến thức bằng câu hỏi trắc nghiệm để nhớ lâu hơn.
          </p>
        </div>
      </div>
    </AppShell>
  );
}