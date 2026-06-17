type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      payload?: EventPayload,
    ) => void;
    plausible?: (eventName: string, options?: { props?: EventPayload }) => void;
  }
}

export function trackEvent(eventName: string, payload?: EventPayload) {
  if (typeof window === "undefined") return;

  window.plausible?.(eventName, payload ? { props: payload } : undefined);
  window.gtag?.("event", eventName, {
    ...payload,
    transport_type: "beacon",
  });
}
