export const weaknessRefreshEvent = "edusaarthi:weakness-refresh";

export function notifyWeaknessRefresh() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(weaknessRefreshEvent));
}

