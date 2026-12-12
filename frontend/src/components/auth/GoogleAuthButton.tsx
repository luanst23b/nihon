"use client";

import { getProviders, signIn } from "next-auth/react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GoogleAuthButton({
  callbackUrl = "/courses",
  onUnavailable,
}: {
  callbackUrl?: string;
  onUnavailable?: (message: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const providers = await getProviders();
      if (!providers?.google) {
        setLoading(false);
        onUnavailable?.(
          "Đăng nhập Google chưa được kích hoạt (thiếu GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET trên server). Vui lòng dùng Email hoặc bật OAuth Google.",
        );
        return;
      }
      const returnWithBookAnim = `/login?oauth_done=1&next=${encodeURIComponent(callbackUrl)}`;
      await signIn("google", { callbackUrl: returnWithBookAnim });
    } catch {
      setLoading(false);
      onUnavailable?.("Không thể kết nối Google OAuth lúc này. Bạn thử lại nhé!");
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      disabled={loading}
      onClick={() => void handleGoogleSignIn()}
      className="h-11 w-full gap-2.5 rounded-xl border-[#ded8ca] bg-white text-sm font-semibold text-[#1f2922] shadow-2xs transition hover:border-[#c8c0af] hover:bg-[#faf8f3]"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin text-[#26563e]" />
      ) : (
        <svg
          aria-hidden="true"
          className="h-4.5 w-4.5 shrink-0"
          viewBox="0 0 24 24"
        >
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
      )}
      <span>
        {loading ? "Đang chuyển hướng Google..." : "Tiếp tục với Google"}
      </span>
    </Button>
  );
}

