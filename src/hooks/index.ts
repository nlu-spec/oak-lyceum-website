import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import seo from '../lib/seo.json';

export function useMedia(q: string) {
  const [m, set] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const l = window.matchMedia(q);
    const on = () => set(l.matches);
    on(); l.addEventListener('change', on);
    return () => l.removeEventListener('change', on);
  }, [q]);
  return m;
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

export function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

export function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, desc] = (seo as unknown as Record<string, string[]>)[pathname] ?? ['Page not found | Oak Lyceum', ''];
    document.title = title;
    const set = (sel: string, attr: string, v: string) => document.querySelector(sel)?.setAttribute(attr, v);
    const url = (import.meta.env.VITE_SITE_URL || 'https://oaklyceum.org') + pathname;
    set('meta[name="description"]', 'content', desc);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', desc);
    set('meta[property="og:url"]', 'content', url);
    set('link[rel="canonical"]', 'href', url);
  }, [pathname]);
}
