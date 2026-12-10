"use client";

import { useEffect, useSyncExternalStore } from "react";
import { WifiOff } from "lucide-react";

function subscribeOnline(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("online", onStoreChange);
  window.addEventListener("offline", onStoreChange);
  return () => {
    window.removeEventListener("online", onStoreChange);
    window.removeEventListener("offline", onStoreChange);
  };
}

function getOfflineSnapshot(): boolean {
  return typeof navigator !== "undefined" ? !navigator.onLine : false;
}

function getServerOfflineSnapshot(): boolean {
  return false;
}

export function SwRegister() {
  const isOffline = useSyncExternalStore(
    subscribeOnline,
    getOfflineSnapshot,
    getServerOfflineSnapshot
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW registration errors in restricted environments
      });
    }
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#FFFF2E]/40 bg-[#171717]/95 px-4 py-1.5 text-xs font-condensed font-bold uppercase tracking-widest text-[#FFFF2E] shadow-xl backdrop-blur-md"
    >
      <WifiOff className="h-3.5 w-3.5" />
      <span>Modo Offline Ativo</span>
    </div>
  );
}
