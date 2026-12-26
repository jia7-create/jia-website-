// Analytics is off unless UMAMI_SITE_ID is set. Point UMAMI_DOMAIN at your own
// Umami script (cloud.umami.is by default) if you ever turn it on.
export const UMAMI_SRC =
  process.env.UMAMI_DOMAIN || "https://cloud.umami.is/script.js";

// script url and collect api share an origin. never throw on a malformed
// UMAMI_DOMAIN: this module is imported by the root layout
export const UMAMI_ORIGIN = URL.canParse(UMAMI_SRC)
  ? new URL(UMAMI_SRC).origin
  : "";
