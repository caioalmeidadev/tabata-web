"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

const DISMISSED_KEY = "tabata.pwaDismissed";

const noopSubscribe = () => () => {};
const getServerFalse = () => false;

function getStandaloneSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function subscribeStandalone(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const standaloneQuery = window.matchMedia("(display-mode: standalone)");
  const fullscreenQuery = window.matchMedia("(display-mode: fullscreen)");
  standaloneQuery.addEventListener("change", onStoreChange);
  fullscreenQuery.addEventListener("change", onStoreChange);
  return () => {
    standaloneQuery.removeEventListener("change", onStoreChange);
    fullscreenQuery.removeEventListener("change", onStoreChange);
  };
}

function getIosSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent.toLowerCase();
  return (
    /iphone|ipad|ipod/.test(ua) &&
    !(window as unknown as { MSStream?: unknown }).MSStream
  );
}

function getDismissedSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeDismissed(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (e.key === DISMISSED_KEY || e.key === null) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener("storage", handleStorage);
  };
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedInSession, setInstalledInSession] = useState(false);
  const [dismissedInSession, setDismissedInSession] = useState(false);

  const isStandaloneMatch = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    getServerFalse
  );
  const isIos = useSyncExternalStore(
    noopSubscribe,
    getIosSnapshot,
    getServerFalse
  );
  const storedDismissed = useSyncExternalStore(
    subscribeDismissed,
    getDismissedSnapshot,
    getServerFalse
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstalledInSession(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const triggerInstall = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
        return true;
      }
    } catch {
      // Ignore prompt errors
    }
    return false;
  };

  const dismissBanner = () => {
    setDismissedInSession(true);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(DISMISSED_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    }
  };

  const isStandalone = isStandaloneMatch || installedInSession;
  const isDismissed = storedDismissed || dismissedInSession;
  const canInstallNative = !isStandalone && deferredPrompt !== null;
  const showIosGuide = !isStandalone && isIos && !deferredPrompt;

  return {
    isStandalone,
    canInstallNative,
    showIosGuide,
    isDismissed,
    triggerInstall,
    dismissBanner,
  };
}
