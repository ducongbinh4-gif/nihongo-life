"use client";

import AdminRoute from "@/components/AdminRoute";
import AppShell from "@/components/AppShell";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function AdminLessonsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    level: "N5",
    topic: "",
    thumbnail_url: "",
    video_url: "",
  });

  function updateField(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function loadItems() {
    if (!supabase) return;

    const { data, error } = await supabase
      .from("lesson_items")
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

    const ext = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from("lesson-media")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("lesson-media")
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  async function saveLesson() {
    if (!supabase) return alert("Chưa kết nối Supabase");

    if (!form.title) return alert("Cần nhập tiêu đề bài học");

    try {
      setLoading(true);

      let thumbnailUrl = form.thumbnail_url;
      let videoUrl = form.video_url;

      if (thumbnailFile) {
        thumbnailUrl = await uploadFile(thumbnailFile, "thumbnails");
      }

      if (videoFile) {
        videoUrl = await uploadFile(videoFile, "videos");
      }

      const payload = {
        ...form,
        thumbnail_url: thumbnailUrl,
        video_url: videoUrl,
      };

      const action = editingId
        ? supabase.from("lesson_items").update(payload).eq("id", editingId)
        : supabase.from("lesson_items").insert(payload);

      const { error } = await action;

      if (error) throw error;

      alert(editingId ? "Đã cập nhật bài học!" : "Đã thêm bài học!");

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
      title: item.title || "",
      description: item.description || "",
      level: item.level || "N5",
      topic: item.topic || "",
      thumbnail_url: item.thumbnail_url || "",
      video_url: item.video_url || "",
    });

    setThumbnailFile(null);
    setVideoFile(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteItem(id: string) {
    if (!supabase) return;

    if (!confirm("Bạn chắc chắn muốn xóa bài học này?")) return;

    const { error } = await supabase
      .from("lesson_items")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Đã xóa bài học!");
    loadItems();
  }

  function resetForm() {
    setEditingId(null);
    setThumbnailFile(null);
    setVideoFile(null);

    setForm({
      title: "",
      description: "",
      level: "N5",
      topic: "",
      thumbnail_url: "",
      video_url: "",
    });
  }

  return (
    <AdminRoute>
      <AppShell>
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-blue-50 p-8">
          <span className="pill">Admin</span>

          <h2 className="mt-4 text-5xl font-black text-brand-navy">
            Quản lý bài học
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Thêm, sửa, xóa bài học, upload thumbnail và video.
          </p>
        </section>

        <div className="card mt-6 max-w-4xl p-8">
          <h3 className="mb-5 text-2xl font-black text-brand-navy">
            {editingId ? "Sửa bài học" : "Thêm bài học mới"}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Tiêu đề bài học"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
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
              <option value="Kaiwa">Kaiwa</option>
              <option value="Tokutei">Tokutei</option>
              <option value="Kaigo">Kaigo</option>
            </select>

            <input
              className="rounded-2xl border border-slate-200 p-4"
              placeholder="Chủ đề"
              value={form.topic}
              onChange={(e) => updateField("topic", e.target.value)}
            />

            <textarea
              className="rounded-2xl border border-slate-200 p-4 md:col-span-2"
              placeholder="Mô tả bài học"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
            />

            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-2 font-black text-brand-navy">Thumbnail</p>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setThumbnailFile(e.target.files?.[0] || null)
                }
              />

              {form.thumbnail_url && (
                <img
                  src={form.thumbnail_url}
                  alt="thumbnail"
                  className="mt-4 h-32 w-full rounded-2xl object-cover"
                />
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-2 font-black text-brand-navy">Video bài học</p>

              <input
                type="file"
                accept="video/*"
                onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
              />

              {form.video_url && (
                <video controls className="mt-4 w-full rounded-2xl">
                  <source src={form.video_url} />
                </video>
              )}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={saveLesson}
              disabled={loading}
              className="btn-primary"
            >
              {loading
                ? "Đang lưu..."
                : editingId
                ? "Cập nhật bài học"
                : "Thêm bài học"}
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
            Danh sách bài học
          </h3>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="card overflow-hidden p-0">
                {item.thumbnail_url && (
                  <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    className="h-44 w-full object-cover"
                  />
                )}

                <div className="p-6">
                  <h3 className="text-2xl font-black text-brand-navy">
                    {item.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.level && <span className="pill">{item.level}</span>}
                    {item.topic && <span className="pill">{item.topic}</span>}
                  </div>

                  <p className="mt-4 text-slate-600">{item.description}</p>

                  {item.video_url && (
                    <video controls className="mt-4 w-full rounded-2xl">
                      <source src={item.video_url} />
                    </video>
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