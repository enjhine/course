import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT } from "@/components/AdsenseHead";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  slot: string;
  format?: string;
  layout?: string;
  className?: string;
  label?: string;
}

/**
 * Unit iklan AdSense responsif. Aman dipanggil berkali-kali.
 */
export default function AdSlot({
  slot,
  format = "auto",
  layout,
  className = "",
  label = "Iklan",
}: AdSlotProps) {
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      /* AdSense belum siap / diblokir */
    }
  }, []);

  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm ${className}`}>
      <p className="mb-2 text-center text-[10px] uppercase tracking-widest text-slate-400">{label}</p>
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-ad-layout={layout}
        data-full-width-responsive="true"
      />
    </div>
  );
}