import { useEffect } from "react";

const CLIENT = "ca-pub-9308517202792186";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Menyuntikkan meta & script Google AdSense ke <head> dokumen.
 * Dipasang sekali di root App sehingga berlaku untuk semua halaman (SPA).
 */
export default function AdsenseHead() {
  useEffect(() => {
    if (!document.querySelector('meta[name="google-adsense-account"]')) {
      const meta = document.createElement("meta");
      meta.name = "google-adsense-account";
      meta.content = CLIENT;
      document.head.appendChild(meta);
    }

    if (!document.querySelector('script[data-adsense-loader="true"]')) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;
      s.crossOrigin = "anonymous";
      s.setAttribute("data-adsense-loader", "true");
      document.head.appendChild(s);
    }

    if (!document.querySelector('meta[name="google-site-verification"]')) {
      const v = document.createElement("meta");
      v.name = "google-site-verification";
      v.content = "f08c47fec0942fa0";
      document.head.appendChild(v);
    }
  }, []);

  return null;
}

export { CLIENT as ADSENSE_CLIENT };