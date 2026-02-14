const CALENDLY_URL = "https://calendly.com/wealthtechconcierge/30min";

export const trackCTAClick = (buttonName: string) => {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "cta_click", {
      event_category: "engagement",
      event_label: buttonName,
    });
  }
};

export { CALENDLY_URL };
