"use client";

import AdminRoute from "@/components/AdminRoute";
import AppShell from "@/components/AppShell";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function AdminVocabularyPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    japanese: "",
    hiragana: "",
    vietnamese: "",
    level: "N5",
    topic: "",
    example: "",
    translation: "",
    image_url: "",
    audio_url: "",
  });

  function updateField(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function loadItems() {
    if (!supabase) return;

    const { data, error } = await supabase
      .from("vocabulary_items")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      alert(error.message);
      return;
    }

    setItems(data || []);
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function uploadFile(file: File, folder: string) {
    if (!supabase) throw new Error("Chưa kết nối Supabase");

    const fileExt = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("vocabulary-media")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("vocabulary-media")
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  async function saveVocabulary() {
    if (!supabase) return alert("Chưa kết nối Supabase");

    if (!form.japanese || !form.vietnamese) {
      return alert("Cần nhập tiếng Nhật và nghĩa tiếng Việt");
    }

    try {
      setLoading(true);

      let imageUrl = form.image_url;
      let audioUrl = form.audio_url;

      if (imageFile) {
        imageUrl = await uploadFile(imageFile, "images");
      }

      if (audioFile) {
        audioUrl = await uploadFile(audioFile, "audio");
      }

      const payload = {
        ...form,
        image_url: imageUrl,
        audio_url: audioUrl,
      };

      const action = editingId
        ? supabase.from("vocabulary_items").update(payload).eq("id", editingId)
        : supabase.from("vocabulary_items").insert(payload);

      const { error } = await action;

      if (error) throw error;

      alert(editingId ? "Đã cập nhật từ vựng!" : "Đã thêm từ vựng!");

      resetForm();
      loadItems();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function editItem(item: any) {
    setEditingId(item.id);

    setForm({
      japanese: item.japanese || "",
      hiragana: item.hiragana || "",
      vietnamese: item.vietnamese || "",
      level: item.level || "N5",
      topic: item.topic || "",
      example: item.example || "",
      translation: item.translation || "",
      image_url: item.image_url || "",
      audio_url: item.audio_url || "",
    });

    setImageFile(null);
    setAudioFile(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteItem(id: string) {
    if (!supabase) return;

    const confirmDelete = confirm("Bạn chắc chắn muốn xóa từ này?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("vocabulary_items")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Đã xóa từ vựng!");
    loadItems();
  }

  function resetForm() {
    setEditingId(null);
    setImageFile(null);
    setAudioFile(null);

    setForm({
      japanese: "",
      hiragana: "",
      vietnamese: "",
      level: "N5",
      topic: "",
      example: "",
      translation: "",
      image_url: "",
      audio_url: "",
    });
  }

  return (
    <AdminRoute>
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">Admin</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Quản lý từ vựng
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Thêm, sửa, xóa từ vựng, upload ảnh minh họa và audio phát âm.
          </p>
        </section>

        <div className="card mt-6 max-w-4xl p-8">
          <h3 className="mb-5 text-2xl font-black text-brand-navy">
            {editingId ? "Sửa từ vựng" : "Thêm từ vựng mới"}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Tiếng Nhật, ví dụ: 病院"
              value={form.japanese}
              onChange={(e) => updateField("japanese", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Hiragana, ví dụ: びょういん"
              value={form.hiragana}
              onChange={(e) => updateField("hiragana", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Nghĩa tiếng Việt"
              value={form.vietnamese}
              onChange={(e) => updateField("vietnamese", e.target.value)}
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
              <option value="Kaiwa">Kaiwa</option>
            </select>

            <input
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Chủ đề"
              value={form.topic}
              onChange={(e) => updateField("topic", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Ví dụ tiếng Nhật"
              value={form.example}
              onChange={(e) => updateField("example", e.target.value)}
            />

            <input
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Dịch ví dụ"
              value={form.translation}
              onChange={(e) => updateField("translation", e.target.value)}
            />

            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-2 font-black text-brand-navy">Ảnh minh họa</p>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />

              {form.image_url && (
                <img
                  src={form.image_url}
                  alt="preview"
                  className="mt-4 h-32 w-full rounded-2xl object-cover"
                />
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-2 font-black text-brand-navy">Audio phát âm</p>

              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
              />

              {form.audio_url && (
                <audio controls className="mt-4 w-full">
                  <source src={form.audio_url} />
                </audio>
              )}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={saveVocabulary}
              disabled={loading}
              className="btn-primary"
            >
              {loading
                ? "Đang lưu..."
                : editingId
                ? "Cập nhật từ vựng"
                : "Thêm từ vựng"}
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
            Danh sách từ đã thêm
          </h3>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="card overflow-hidden p-0">
                {item.image_url && (
                  <img
                    src={item.image_url}
                    alt={item.japanese}
                    className="h-44 w-full object-cover"
                  />
                )}

                <div className="p-6">
                  <h3 className="text-3xl font-black text-brand-navy">
                    {item.japanese}
                  </h3>

                  <p className="font-bold text-slate-500">{item.hiragana}</p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="pill">{item.level}</span>
                    {item.topic && <span className="pill">{item.topic}</span>}
                  </div>

                  <p className="mt-4">
                    <b>Nghĩa:</b> {item.vietnamese}
                  </p>

                  {item.example && (
                    <div className="mt-4 border-l-4 border-brand-orange pl-3 text-slate-600">
                      <p>{item.example}</p>
                      <p>{item.translation}</p>
                    </div>
                  )}

                  {item.audio_url && (
                    <audio controls className="mt-4 w-full">
                      <source src={item.audio_url} />
                    </audio>
                  )}

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => editItem(item)}
                      className="btn-secondary"
                    >
                      Sửa
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="rounded-2xl bg-red-500 px-4 py-3 font-extrabold text-white"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </AppShell>
    </AdminRoute>
  );
}