"use client";

import AdminRoute from "@/components/AdminRoute";
import AppShell from "@/components/AppShell";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function AdminKanjiPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    kanji: "",
    meaning: "",
    onyomi: "",
    kunyomi: "",
    hanviet: "",
    level: "N5",
    example: "",
    translation: "",
    stroke_count: "",
  });

  function updateField(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function loadItems() {
    if (!supabase) return;

    const { data, error } = await supabase
      .from("kanji_items")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) return alert(error.message);

    setItems(data || []);
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function saveKanji() {
    if (!supabase) return alert("Chưa kết nối Supabase");
    if (!form.kanji || !form.meaning) {
      return alert("Cần nhập Kanji và nghĩa");
    }

    setLoading(true);

    const payload = {
      kanji: form.kanji,
      meaning: form.meaning,
      onyomi: form.onyomi,
      kunyomi: form.kunyomi,
      hanviet: form.hanviet,
      level: form.level,
      example: form.example,
      translation: form.translation,
      stroke_count: form.stroke_count ? Number(form.stroke_count) : null,
    };

    const action = editingId
      ? supabase.from("kanji_items").update(payload).eq("id", editingId)
      : supabase.from("kanji_items").insert(payload);

    const { error } = await action;

    setLoading(false);

    if (error) return alert(error.message);

    alert(editingId ? "Đã cập nhật Kanji!" : "Đã thêm Kanji!");
    resetForm();
    loadItems();
  }

  function editItem(item: any) {
    setEditingId(item.id);
    setForm({
      kanji: item.kanji || "",
      meaning: item.meaning || "",
      onyomi: item.onyomi || "",
      kunyomi: item.kunyomi || "",
      hanviet: item.hanviet || "",
      level: item.level || "N5",
      example: item.example || "",
      translation: item.translation || "",
      stroke_count: item.stroke_count ? String(item.stroke_count) : "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteItem(id: string) {
    if (!supabase) return;
    if (!confirm("Bạn chắc chắn muốn xóa Kanji này?")) return;

    const { error } = await supabase.from("kanji_items").delete().eq("id", id);

    if (error) return alert(error.message);

    alert("Đã xóa Kanji!");
    loadItems();
  }

  function resetForm() {
    setEditingId(null);
    setForm({
      kanji: "",
      meaning: "",
      onyomi: "",
      kunyomi: "",
      hanviet: "",
      level: "N5",
      example: "",
      translation: "",
      stroke_count: "",
    });
  }

  return (
    <AdminRoute>
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">Admin</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Quản lý Kanji
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Thêm, sửa, xóa Kanji trong Supabase.
          </p>
        </section>

        <div className="card mt-6 max-w-4xl p-8">
          <h3 className="mb-5 text-2xl font-black text-brand-navy">
            {editingId ? "Sửa Kanji" : "Thêm Kanji mới"}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-2xl border border-slate-200 p-4 text-3xl font-black"
              placeholder="Kanji, ví dụ: 休"
              value={form.kanji}
              onChange={(e) => updateField("kanji", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Nghĩa, ví dụ: nghỉ"
              value={form.meaning}
              onChange={(e) => updateField("meaning", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Âm Hán Việt"
              value={form.hanviet}
              onChange={(e) => updateField("hanviet", e.target.value)}
            />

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
            </select>

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Onyomi, ví dụ: キュウ"
              value={form.onyomi}
              onChange={(e) => updateField("onyomi", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Kunyomi, ví dụ: やすむ"
              value={form.kunyomi}
              onChange={(e) => updateField("kunyomi", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Số nét"
              type="number"
              value={form.stroke_count}
              onChange={(e) => updateField("stroke_count", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Ví dụ, ví dụ: 休みます"
              value={form.example}
              onChange={(e) => updateField("example", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Dịch ví dụ"
              value={form.translation}
              onChange={(e) => updateField("translation", e.target.value)}
            />
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={saveKanji}
              disabled={loading}
              className="btn-primary"
            >
              {loading
                ? "Đang lưu..."
                : editingId
                ? "Cập nhật Kanji"
                : "Thêm Kanji"}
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
            Danh sách Kanji
          </h3>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="card p-6">
                <h3 className="text-6xl font-black text-brand-navy">
                  {item.kanji}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.level && <span className="pill">{item.level}</span>}
                  {item.hanviet && <span className="pill">{item.hanviet}</span>}
                  {item.stroke_count && (
                    <span className="pill">{item.stroke_count} nét</span>
                  )}
                </div>

                <p className="mt-4">
                  <b>Nghĩa:</b> {item.meaning}
                </p>

                <p>
                  <b>Onyomi:</b> {item.onyomi}
                </p>

                <p>
                  <b>Kunyomi:</b> {item.kunyomi}
                </p>

                {item.example && (
                  <div className="mt-4 border-l-4 border-brand-orange pl-3 text-slate-600">
                    <p>{item.example}</p>
                    <p>{item.translation}</p>
                  </div>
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