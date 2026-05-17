"use client";

import { markProgress } from "@/lib/progress";
import { useState } from "react";

export default function MarkProgressButton({
  itemType,
  itemId,
}: {
  itemType: string;
  itemId: string;
}) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    try {
      setLoading(true);
      await markProgress(itemType, itemId);
      setDone(true);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || done}
      className={done ? "btn-secondary opacity-70" : "btn-primary"}
    >
      {loading
        ? "Đang lưu tiến độ..."
        : done
        ? "Đã hoàn thành ✅"
        : "Tôi đã học xong"}
    </button>
  );
}