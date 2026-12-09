"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider, useSession } from "next-auth/react";
import { Suspense, useEffect, useState } from "react";
import { flushOfflineSrsQueue } from "@/lib/offline-sync";
import { AppShell } from "./app-shell";
import { NavigationProgress } from "./navigation-progress";

function OfflinePwaBootstrap() {
  const { data: session } = useSession();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const token = session?.accessToken;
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
        <OfflinePwaBootstrap />
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <AppShell>{children}</AppShell>
      </QueryClientProvider>
    </SessionProvider>
  );
}
