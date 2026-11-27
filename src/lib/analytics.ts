/**
 * Analytics-ready event layer (no provider is bundled).
 *
 * Every tracked interaction dispatches a `proftify:analytics` CustomEvent on
 * window and pushes to `window.dataLayer` if one exists (e.g. once Google Tag
 * Manager is installed). To connect a provider, either load GTM, or listen:
 *
 *   window.addEventListener('proftify:analytics', (e) => {
 *     const { name, props } = (e as CustomEvent).detail;
 *     myProvider.track(name, props);
 *   });
 *
 * Event names used: cta_click, whatsapp_click, instagram_click,
 * language_switch, enquiry_whatsapp_open.
 */
import { useCallback } from 'react';

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function track(name: string, props: AnalyticsProps = {}) {
  if (typeof window === 'undefined') return;
  const detail = { name, props, ts: Date.now() };
  window.dispatchEvent(new CustomEvent('proftify:analytics', { detail }));
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...props });
}

export function useAnalytics() {
  return useCallback(track, []);
}
