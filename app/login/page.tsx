"use client";

import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    if (!supabase) return alert("Chưa kết nối Supabase");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return alert(error.message);

    router.push("/dashboard");
  }

  async function register() {
    if (!supabase) return alert("Chưa kết nối Supabase");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return alert(error.message);

    alert("Đăng ký thành công. Hãy kiểm tra email nếu Supabase yêu cầu xác nhận.");
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-black text-brand-navy">Đăng nhập</h1>
        <p className="mt-2 text-slate-500">Vào tài khoản Nihongo Life</p>

        <input
          className="mt-6 w-full rounded-2xl border border-slate-200 p-4"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="mt-3 w-full rounded-2xl border border-slate-200 p-4"
          placeholder="Mật khẩu"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login} className="btn-primary mt-5 w-full">
          Đăng nhập
        </button>

        <button onClick={register} className="btn-secondary mt-3 w-full">
          Tạo tài khoản mới
        </button>
      </div>
    </main>
  );
}