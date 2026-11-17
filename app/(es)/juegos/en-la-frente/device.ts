/**
 * Browser helpers for En la frente. All optional and failure-tolerant: when an
 * API is missing or refused, the game keeps working with the touch buttons
 * and a large word on screen.
 *
 * Privacy: orientation readings are processed in memory only while a turn is
 * running and are never stored or sent anywhere.
 */

export type MotionAccess = "unknown" | "granted" | "denied" | "unsupported";

type OrientationEventWithPermission = { requestPermission?: () => Promise<"granted" | "denied" | "default"> };

/** True on Safari for iOS/iPadOS 13+, which needs `requestPermission()` after a tap. */
export function motionNeedsPrompt(): boolean {
  if (typeof window === "undefined" || typeof window.DeviceOrientationEvent === "undefined") return false;
  return typeof (window.DeviceOrientationEvent as unknown as OrientationEventWithPermission).requestPermission === "function";
}

/**
 * Asks for motion access. Must be called synchronously from a tap handler on
 * iOS. Elsewhere the event needs no permission; whether a sensor exists is only
 * known when the first reading with values arrives.
 */
export async function requestMotionAccess(): Promise<MotionAccess> {
  if (typeof window === "undefined" || typeof window.DeviceOrientationEvent === "undefined") return "unsupported";
  const api = window.DeviceOrientationEvent as unknown as OrientationEventWithPermission;
  if (typeof api.requestPermission !== "function") return "granted";
  try {
    return (await api.requestPermission()) === "granted" ? "granted" : "denied";
  } catch {
    return "denied";
  }
}

type LockableOrientation = ScreenOrientation & { lock?: (orientation: string) => Promise<void>; unlock?: () => void };

/** Full screen on `element` and landscape lock, if the browser allows them (call from a tap). */
export async function enterImmersive(element: HTMLElement | null): Promise<void> {
  try {
    if (element && !document.fullscreenElement && typeof element.requestFullscreen === "function") await element.requestFullscreen({ navigationUI: "hide" });
  } catch { /* Not available (e.g. iPhone): the stage still covers the page. */ }
  try {
    await (screen.orientation as LockableOrientation | undefined)?.lock?.("landscape");
  } catch { /* Usually requires full screen; the word is rotated or large instead. */ }
}

export function exitImmersive(): void {
  try { (screen.orientation as LockableOrientation | undefined)?.unlock?.(); } catch { /* Ignore. */ }
  try { if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined); } catch { /* Ignore. */ }
}

/** Keeps the screen on while a turn runs. Returns a release function (no-op if unsupported). */
export async function keepScreenOn(): Promise<() => void> {
  try {
    if (!("wakeLock" in navigator)) return () => undefined;
    const sentinel = await navigator.wakeLock.request("screen");
    return () => { void sentinel.release().catch(() => undefined); };
  } catch {
    return () => undefined;
  }
}
