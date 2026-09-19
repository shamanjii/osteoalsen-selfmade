import posthog from 'posthog-js';
import { getOrCreateAttribution } from './analytics-attribution';
import { getAnalyticsConsent } from './analytics-consent';

let initializing: Promise<boolean> | null = null;

export function initPostHog(): Promise<boolean> {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'granted') return Promise.resolve(false);
  if (posthog.__loaded) {
    posthog.opt_in_capturing({ captureEventName: false });
    return Promise.resolve(true);
  }
  if (initializing) return initializing;

  initializing = new Promise((resolve) => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
    if (!key || !host) {
      if (process.env.NODE_ENV === 'development') console.warn('PostHog is not configured');
      resolve(false);
      return;
    }
    posthog.init(key, {
      api_host: host,
      person_profiles: 'never',
      ip: false,
      persistence: 'localStorage+cookie',
      capture_pageview: false,
      capture_pageleave: false,
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_external_dependency_loading: true,
      capture_performance: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      advanced_disable_flags: true,
      opt_out_persistence_by_default: true,
      loaded: () => resolve(true),
    });
  });
  return initializing;
}

export async function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  if (getAnalyticsConsent() !== 'granted' || !(await initPostHog())) return;
  posthog.capture(eventName, {
    ...getOrCreateAttribution(),
    page_path: window.location.pathname,
    ...properties,
  });
}

export function trackPageView() {
  return trackEvent('$pageview', { $current_url: window.location.href, page_title: document.title });
}

export function disablePostHog() {
  if (!posthog.__loaded) return;
  posthog.opt_out_capturing();
  posthog.reset();
}

export function getPostHog() { return posthog; }
