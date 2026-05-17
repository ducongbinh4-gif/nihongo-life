import Link from "next/link";

export default function CourseCard({ course }: { course: any }) {
  return (
    <article className="card relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-soft">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-blue to-brand-orange" />

      <span className="pill">{course.level}</span>

      <h3 className="mt-4 text-xl font-black text-brand-navy">
        {course.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {course.desc}
      </p>

      <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-slate-500">
        <span>🎬 {course.lessons} bài học</span>
        <span>📝 {course.tests} bài luyện tập</span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-orange"
          style={{ width: `${course.progress}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-500">
        Đã hoàn thành {course.progress}% lộ trình
      </p>

      <div className="mt-5">
        <Link className="btn-primary" href={`/courses/${course.id}`}>
          Vào học
        </Link>
      </div>
    </article>
  );
}