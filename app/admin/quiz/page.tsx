"use client";

import AdminRoute from "@/components/AdminRoute";
import AppShell from "@/components/AppShell";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function AdminQuizPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    question: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: "",
    explanation: "",
    level: "N5",
    topic: "",
  });

  function updateField(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function loadItems() {
    if (!supabase) return;

    const { data, error } = await supabase
      .from("quiz_items")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) return alert(error.message);

    setItems(data || []);
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function saveQuiz() {
    if (!supabase) return alert("Chưa kết nối Supabase");

    if (
      !form.question ||
      !form.option_a ||
      !form.option_b ||
      !form.option_c ||
      !form.correct_answer
    ) {
      return alert("Cần nhập câu hỏi, ít nhất 3 đáp án và đáp án đúng");
    }

    setLoading(true);

    const action = editingId
      ? supabase.from("quiz_items").update(form).eq("id", editingId)
      : supabase.from("quiz_items").insert(form);

    const { error } = await action;

    setLoading(false);

    if (error) return alert(error.message);

    alert(editingId ? "Đã cập nhật quiz!" : "Đã thêm quiz!");

    resetForm();
    loadItems();
  }

  function editItem(item: any) {
    setEditingId(item.id);

    setForm({
      question: item.question || "",
      option_a: item.option_a || "",
      option_b: item.option_b || "",
      option_c: item.option_c || "",
      option_d: item.option_d || "",
      correct_answer: item.correct_answer || "",
      explanation: item.explanation || "",
      level: item.level || "N5",
      topic: item.topic || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteItem(id: string) {
    if (!supabase) return;

    if (!confirm("Bạn chắc chắn muốn xóa câu hỏi này?")) return;

    const { error } = await supabase.from("quiz_items").delete().eq("id", id);

    if (error) return alert(error.message);

    alert("Đã xóa quiz!");
    loadItems();
  }

  function resetForm() {
    setEditingId(null);

    setForm({
      question: "",
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      correct_answer: "",
      explanation: "",
      level: "N5",
      topic: "",
    });
  }

  return (
    <AdminRoute>
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">Admin</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Quản lý Quiz
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Thêm, sửa, xóa câu hỏi trắc nghiệm cho người học.
          </p>
        </section>

        <div className="card mt-6 max-w-4xl p-8">
          <h3 className="mb-5 text-2xl font-black text-brand-navy">
            {editingId ? "Sửa câu hỏi" : "Thêm câu hỏi mới"}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <textarea
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Câu hỏi"
              value={form.question}
              onChange={(e) => updateField("question", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Đáp án A"
              value={form.option_a}
              onChange={(e) => updateField("option_a", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Đáp án B"
              value={form.option_b}
              onChange={(e) => updateField("option_b", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Đáp án C"
              value={form.option_c}
              onChange={(e) => updateField("option_c", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Đáp án D - có thể bỏ trống"
              value={form.option_d}
              onChange={(e) => updateField("option_d", e.target.value)}
            />

            <select
              className="rounded-2xl border border-slate-200 p-4"
              value={form.correct_answer}
              onChange={(e) => updateField("correct_answer", e.target.value)}
            >
              <option value="">Chọn đáp án đúng</option>
              <option value={form.option_a}>A - {form.option_a}</option>
              <option value={form.option_b}>B - {form.option_b}</option>
              <option value={form.option_c}>C - {form.option_c}</option>
              {form.option_d && (
                <option value={form.option_d}>D - {form.option_d}</option>
              )}
            </select>

            <select
              className="rounded-2xl border border-slate-200 p-4"
              value={form.level}
              onChange={(e) => updateField("level", e.target.value)}
            >
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
              <option value="N2">N2</option>
              <option value="N1">N1</option>
              <option value="Kaigo">Kaigo</option>
              <option value="Tokutei">Tokutei</option>
              <option value="Kaiwa">Kaiwa</option>
            </select>

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Chủ đề"
              value={form.topic}
              onChange={(e) => updateField("topic", e.target.value)}
            />

            <textarea
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Giải thích đáp án"
              value={form.explanation}
              onChange={(e) => updateField("explanation", e.target.value)}
            />
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={saveQuiz}
              disabled={loading}
              className="btn-primary"
            >
              {loading
                ? "Đang lưu..."
                : editingId
                ? "Cập nhật quiz"
                : "Thêm quiz"}
            </button>

            {editingId && (
              <button onClick={resetForm} className="btn-secondary">
                Hủy sửa
              </button>
            )}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="mb-4 text-2xl font-black text-brand-navy">
            Danh sách câu hỏi
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {items.map((item) => (
              <article key={item.id} className="card p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  {item.level && <span className="pill">{item.level}</span>}
                  {item.topic && <span className="pill">{item.topic}</span>}
                </div>

                <h3 className="text-xl font-black text-brand-navy">
                  {item.question}
                </h3>

                <div className="mt-4 space-y-2 text-slate-600">
                  <p>A. {item.option_a}</p>
                  <p>B. {item.option_b}</p>
                  <p>C. {item.option_c}</p>
                  {item.option_d && <p>D. {item.option_d}</p>}
                </div>

                <p className="mt-4 font-black text-green-600">
                  Đúng: {item.correct_answer}
                </p>

                {item.explanation && (
                  <p className="mt-2 text-slate-500">
                    {item.explanation}
                  </p>
                )}

                <div className="mt-5 flex gap-3">
                  <button onClick={() => editItem(item)} className="btn-secondary">
                    Sửa
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="rounded-2xl bg-red-500 px-4 py-3 font-extrabold text-white"
                  >
                    Xóa
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </AppShell>
    </AdminRoute>
  );
}