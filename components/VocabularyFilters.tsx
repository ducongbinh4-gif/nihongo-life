"use client";

export default function VocabularyFilters({
  search,
  setSearch,
  level,
  setLevel,
  topic,
  setTopic,
  topics,
}: {
  search: string;
  setSearch: (value: string) => void;
  level: string;
  setLevel: (value: string) => void;
  topic: string;
  setTopic: (value: string) => void;
  topics: string[];
}) {
  return (
    <div className="card mt-6 p-5">
      <div className="grid gap-3 md:grid-cols-[1fr_180px_220px]">
        <input
          className="rounded-2xl border border-slate-200 p-4"
          placeholder="Tìm theo tiếng Nhật, hiragana hoặc nghĩa tiếng Việt..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="rounded-2xl border border-slate-200 p-4"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="all">Tất cả cấp độ</option>
          <option value="N5">N5</option>
          <option value="N4">N4</option>
          <option value="N3">N3</option>
          <option value="N2">N2</option>
          <option value="N1">N1</option>
          <option value="Kaiwa">Giao tiếp</option>
          <option value="Tokutei">Tokutei</option>
          <option value="Kaigo">Kaigo</option>
        </select>

        <select
          className="rounded-2xl border border-slate-200 p-4"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="all">Tất cả chủ đề</option>
          {topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}