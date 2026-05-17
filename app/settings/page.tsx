import AppShell from "@/components/AppShell";

export default function SettingsPage() {
  return (
    <AppShell>
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
        <span className="pill">⚙️ Cài đặt học tập</span>

        <h2 className="mt-4 text-5xl font-black text-brand-navy">
          Cá nhân hóa trải nghiệm học
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Quản lý mục tiêu học, chế độ hiển thị và các tùy chọn giúp bạn học
          tiếng Nhật thoải mái hơn mỗi ngày.
        </p>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-2xl font-black text-brand-navy">
            Mục tiêu học mỗi ngày
          </h3>

          <p className="mt-2 text-slate-500">
            Đặt mục tiêu nhỏ để duy trì thói quen học đều đặn.
          </p>

          <div className="mt-5 rounded-3xl bg-slate-50 p-5">
            <p className="font-black text-brand-navy">
              Gợi ý: 15 phút mỗi ngày
            </p>

            <p className="mt-2 text-slate-500">
              Học một chút mỗi ngày sẽ hiệu quả hơn học quá nhiều trong một lần.
            </p>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-2xl font-black text-brand-navy">
            Trạng thái tài khoản
          </h3>

          <p className="mt-2 text-slate-500">
            Tiến độ học của bạn được lưu lại để có thể tiếp tục học ở lần sau.
          </p>

          <div className="mt-5 rounded-3xl bg-slate-50 p-5">
            <p className="font-black text-brand-navy">
              Đồng bộ tiến độ học tập
            </p>

            <p className="mt-2 text-slate-500">
              Các nội dung đã hoàn thành sẽ được ghi nhận trong bảng học tập.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}