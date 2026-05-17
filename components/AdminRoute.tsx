"use client";

import { ADMIN_EMAIL } from "@/lib/admin";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAdmin() {
      if (!supabase) {
        router.push("/dashboard");
        return;
      }

      const { data } = await supabase.auth.getUser();

      if (data.user?.email !== ADMIN_EMAIL) {
        router.push("/dashboard");
        return;
      }

      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-lg font-black text-brand-navy">
          Đang kiểm tra quyền admin...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}