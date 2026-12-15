"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider, useSession } from "next-auth/react";
import { Suspense, useEffect, useState } from "react";
import { getApiBaseUrlForPath } from "@/lib/api-client";
import { setClientSpeechToken } from "@/lib/japanese";
import { flushOfflineSrsQueue } from "@/lib/offline-sync";
import { AuthBookTransitionProvider } from "./auth/AuthBookTransitionContext";
import { AppShell } from "./app-shell";
import { NavigationProgress } from "./navigation-progress";

const SESSION_PING_KEY = "haru_api_ping_ts_v1";

function OfflinePwaBootstrap() {
  const { data: session } = useSession();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const now = Date.now();
      const prev = Number(window.sessionStorage.getItem(SESSION_PING_KEY) || "0");
      if (prev && now - prev < 10 * 60 * 1000) return;
      window.sessionStorage.setItem(SESSION_PING_KEY, String(now));
    } catch {
      // Ignore storage failures in private browsing modes
    }
    const base = getApiBaseUrlForPath("/ping");
    void fetch(`${base}/ping`, { method: "GET", cache: "no-store" }).catch(
      () => undefined,
    );
  }, []);

  useEffect(() => {
    const token = session?.accessToken;
    setClientSpeechToken(token);
    if (!token) return;
    void flushOfflineSrsQueue(token);
    const onOnline = () => {
      void flushOfflineSrsQueue(token);
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [session?.accessToken]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            gcTime: 15 * 60 * 1000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  return (
    <SessionProvider refetchOnWindowFocus={false}>
      <QueryClientProvider client={queryClient}>
        <AuthBookTransitionProvider>
          <OfflinePwaBootstrap />
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <AppShell>{children}</AppShell>
        </AuthBookTransitionProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
