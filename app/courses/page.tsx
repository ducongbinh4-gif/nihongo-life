import AppShell from "@/components/AppShell";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/data";

export default function CoursesPage() {
  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">🎓 Lộ trình học</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Chọn khóa học phù hợp với mục tiêu của bạn
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Bạn có thể bắt đầu từ cấp độ cơ bản, luyện giao tiếp đời sống hoặc học
          tiếng Nhật phục vụ công việc tại Nhật.
        </p>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </AppShell>
  );
}