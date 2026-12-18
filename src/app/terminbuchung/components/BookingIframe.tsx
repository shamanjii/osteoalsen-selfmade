"use client";
import { useState, useEffect, useRef } from "react";
import { trackEvent } from "@/components/Analytics";
import { attributionQueryString } from "@/lib/analytics-attribution";
import { ANALYTICS_CONSENT_EVENT, getAnalyticsConsent } from "@/lib/analytics-consent";

export default function BookingIframe() {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeHeight, setIframeHeight] = useState<number>(900);
  // Erst nach der ersten Hoehenmeldung von Lucar folgt das iframe dem Inhalt;
  // bis dahin haelt es die Startgroesse.
  const [autoHeight, setAutoHeight] = useState(false);
  const [hasScrolledToIframe, setHasScrolledToIframe] = useState(false);
  const [iframeSrc, setIframeSrc] = useState("https://lucar.app/booking/osteopathie-alsen?embed=true");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const pageLoadTime = useRef<number>(Date.now());
  const completedBookings = useRef(new Set<string>());

  useEffect(() => {
    const updateSource = () => {
      const attribution = getAnalyticsConsent() === 'granted' ? attributionQueryString() : '';
      setIframeSrc(`https://lucar.app/booking/osteopathie-alsen?embed=true${attribution ? `&${attribution}` : ''}`);
    };
    updateSource();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, updateSource);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, updateSource);
  }, []);

  // Listen for postMessage from Lucar (resize + booking events)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://lucar.app') return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (!event.data || typeof event.data !== 'object') return;

      switch (event.data.type) {
        case 'lucar:ready':
        case 'lucar:resize':
          if (typeof event.data.height === 'number' && event.data.height > 0) {
            setIframeHeight(Math.ceil(event.data.height));
            setAutoHeight(true);
          }
          break;
        case 'lucar:slot_selected':
          trackEvent('booking_slot_selected');
          break;
        case 'lucar:form_started':
          trackEvent('booking_form_started');
          break;
        case 'lucar:booking_failed':
          trackEvent('booking_failed');
          break;
        case 'lucar:booking_completed':
          // Use the appointment id only locally to suppress duplicate messages.
          // It is deliberately never sent to analytics.
          const dedupeKey = typeof event.data.appointmentId === 'string'
            ? event.data.appointmentId
            : `completion-${Date.now()}`;
          if (!completedBookings.current.has(dedupeKey)) {
            completedBookings.current.add(dedupeKey);
            trackEvent('booking_completed');
          }
          break;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Track scroll to iframe (user engagement)
  useEffect(() => {
    if (!iframeRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasScrolledToIframe) {
            setHasScrolledToIframe(true);
            trackEvent('booking_calendar_viewed');
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(iframeRef.current);
    return () => observer.disconnect();
  }, [hasScrolledToIframe]);

  // Handle iframe load
  const handleIframeLoad = () => {
    const loadTime = Date.now() - pageLoadTime.current;
    setIframeLoaded(true);
    trackEvent('booking_calendar_loaded', { load_time_ms: loadTime });
  };

  return (
    <div id="booking-iframe" className="relative">
      {!iframeLoaded && (
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-slate-300 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Terminkalender wird geladen...</p>
          </div>
        </div>
      )}
      {/* Hoehe als Style statt als height-Attribut: ein CSS-Reset der Seite
          ueberschrieb das Attribut, das iframe blieb auf der Mindesthoehe und
          bekam beim Aufklappen der Uhrzeiten einen Scrollbalken (26.09.2026). */}
      <iframe
        ref={iframeRef}
        src={iframeSrc}
        width="100%"
        scrolling={autoHeight ? 'no' : undefined}
        style={{
          height: `${iframeHeight}px`,
          border: 'none',
          overflow: autoHeight ? 'hidden' : undefined,
          transition: 'height 0.25s ease',
        }}
        loading="lazy"
        onLoad={handleIframeLoad}
        className="w-full"
        title="Online-Terminbuchung"
      />
      {/* Hinweiszeile aus dem Lucar-Einbaucode (#1503 in lucar-app): statischer
          Link ohne Cookies, Ankertext bleibt die Marke. */}
      <p className="mt-2 text-center text-xs text-slate-400">
        <a
          href="https://lucar.app/?utm_source=praxis-buchung&utm_medium=referral&utm_campaign=buchungsseite-hinweis&utm_content=einbaucode"
          className="hover:text-slate-600 hover:underline underline-offset-2"
        >
          Online-Buchung mit lucar
        </a>
      </p>
    </div>
  );
}
