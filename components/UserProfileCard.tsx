"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function UserProfileCard() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase!.auth.getUser();
      setEmail(data.user?.email || "");
    }

    getUser();
  }, []);

  return (
    <div className="mb-5 rounded-3xl bg-gradient-to-br from-brand-blue to-brand-navy p-5 text-white shadow-soft">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 font-black">
        {email ? email[0].toUpperCase() : "U"}
      </div>

      <h3 className="font-black">Xin chào 👋</h3>

      <p className="break-words text-sm text-white/75">
        {email || "Đang tải tài khoản..."}
      </p>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-1/3 rounded-full bg-brand-orange" />
      </div>
    </div>
  );
}
