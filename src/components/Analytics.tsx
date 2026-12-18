'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ANALYTICS_CONSENT_EVENT,
  AnalyticsConsent,
  getAnalyticsConsent,
  setAnalyticsConsent,
} from '@/lib/analytics-consent';

export default function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<AnalyticsConsent>(null);
  const [showSettings, setShowSettings] = useState(false);
  const lastPage = useRef<string | null>(null);

  useEffect(() => {
    setConsent(getAnalyticsConsent());
    const onConsent = (event: Event) => setConsent(event instanceof CustomEvent ? event.detail : getAnalyticsConsent());
    const onOpen = () => setShowSettings(true);
    window.addEventListener(ANALYTICS_CONSENT_EVENT, onConsent);
    window.addEventListener('osteoalsen:open-privacy-settings', onOpen);
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, onConsent);
      window.removeEventListener('osteoalsen:open-privacy-settings', onOpen);
    };
  }, []);

  useEffect(() => {
    if (consent !== 'granted' || lastPage.current === pathname) return;
    lastPage.current = pathname;
    import('@/lib/posthog').then(({ trackPageView }) => trackPageView());
  }, [consent, pathname]);

  useEffect(() => {
    if (consent !== 'granted') return;
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      let eventName: string | null = null;
      if (href.startsWith('tel:')) eventName = 'phone_clicked';
      else if (href.startsWith('mailto:')) eventName = 'email_clicked';
      else if (href.includes('/terminbuchung') || href === '#booking-iframe') eventName = 'booking_cta_clicked';
      if (!eventName) return;
      import('@/lib/posthog').then(({ trackEvent }) => trackEvent(eventName!, {
        cta_location: anchor.dataset.analyticsLocation || window.location.pathname,
      }));
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [consent]);

  const choose = useCallback((value: Exclude<AnalyticsConsent, null>) => {
    setAnalyticsConsent(value);
    setConsent(value);
    setShowSettings(false);
    if (value === 'denied') import('@/lib/posthog').then(({ disablePostHog }) => disablePostHog());
  }, []);

  const open = consent === null || showSettings;
  return (
    <>
      {open && (
        <div className="fixed inset-x-3 bottom-3 z-[100] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:inset-x-auto sm:left-4 sm:bottom-4 sm:max-w-sm sm:p-5" role="dialog" aria-label="Datenschutz-Einstellungen">
          <p className="font-epilogue text-base font-semibold text-slate-900">Ihre Privatsphäre ist uns wichtig</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 hyphens-manual">
            Wir möchten verstehen, wie Patientinnen und Patienten zu uns finden. Mit Ihrem Einverständnis zählen wir dafür Seitenaufrufe, ohne Nutzerprofil und ohne Ihre IP-Adresse zu speichern, auf Servern in Frankfurt. Angaben aus der Terminbuchung werden nie erfasst.{' '}
            <Link href="/datenschutz/" className="underline underline-offset-2 hover:text-slate-900">Datenschutz</Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose('denied')} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Ablehnen</button>
            <button type="button" onClick={() => choose('granted')} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700">Einverstanden</button>
          </div>
        </div>
      )}
      {!open && (
        <button type="button" onClick={() => setShowSettings(true)} className="fixed bottom-2 left-2 z-[90] rounded bg-white/90 px-2 py-1 text-xs text-slate-600 shadow hover:text-slate-900">
          Datenschutz-Einstellungen
        </button>
      )}
    </>
  );
}

export const trackEvent = (eventName: string, parameters?: Record<string, unknown>) => {
  if (typeof window === 'undefined') return;
  import('@/lib/posthog').then(({ trackEvent: capture }) => capture(eventName, parameters));
};

export const trackConversion = (name: string, value?: number) =>
  trackEvent('conversion', { conversion_name: name, conversion_value: value || 1 });

export const trackAppointmentClick = (source: string) =>
  trackEvent('booking_cta_clicked', { cta_location: source });

export const trackContactFormSubmit = () => trackEvent('contact_form_submitted');
