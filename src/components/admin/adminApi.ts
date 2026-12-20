'use client';

import { handleOfflineRequest } from '../../lib/offlineFallback';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

let _offlineMode = false;
const _listeners = new Set<(offline: boolean) => void>();

export function isAdminOfflineMode(): boolean {
  return _offlineMode;
}

export function onOfflineModeChange(fn: (offline: boolean) => void): () => void {
  _listeners.add(fn);
  fn(_offlineMode);
  return () => {
    _listeners.delete(fn);
  };
}

function setOfflineMode(next: boolean) {
  if (_offlineMode !== next) {
    _offlineMode = next;
    _listeners.forEach((fn) => fn(next));
  }
}

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('savo_admin_token');
}

export function setAdminToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem('savo_admin_token', token);
  else localStorage.removeItem('savo_admin_token');
}

async function fetchWithOfflineFallback<T = any>(
  path: string,
  options: RequestInit = {},
  { includeAdminAuth = false, forceLive = false }: { includeAdminAuth?: boolean; forceLive?: boolean } = {}
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();

  if (!forceLive && _offlineMode) {
    return handleOfflineRequest(method, path, options.body);
  }

  const token = includeAdminAuth ? getAdminToken() : null;
  const headers: Record<string, string> = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {})
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers, signal: controller.signal });
    clearTimeout(timer);

    if (res.status === 502 || res.status === 503 || res.status === 504) {
      setOfflineMode(true);
      return handleOfflineRequest(method, path, options.body);
    }

    if (includeAdminAuth && res.status === 401) {
      setAdminToken(null);
    }

    const rawText = await res.text();
    const trimmed = rawText.trim();
    if (trimmed && !trimmed.startsWith('{')) {
      setOfflineMode(true);
      return handleOfflineRequest(method, path, options.body);
    }

    const data = trimmed ? JSON.parse(trimmed) : {};
    if (!res.ok) {
      throw new Error(data.message || `Request failed (${res.status})`);
    }

    setOfflineMode(false);
    return data;
  } catch (err: any) {
    clearTimeout(timer);
    if (err instanceof Error && !err.message.includes('Failed to fetch') && err.name !== 'AbortError' && !err.message.includes('NetworkError') && !err.message.includes('fetch')) {
      throw err;
    }
    setOfflineMode(true);
    return handleOfflineRequest(method, path, options.body);
  }
}

export function adminFetch<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  return fetchWithOfflineFallback<T>(path, options, { includeAdminAuth: true });
}

export function publicFetch<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  return fetchWithOfflineFallback<T>(path, options, { includeAdminAuth: false });
}

export async function retryLiveBackend(): Promise<boolean> {
  await fetchWithOfflineFallback('/admin/overview', { method: 'GET' }, { includeAdminAuth: true, forceLive: true }).catch(() => {});
  return !_offlineMode;
}

export function getDownloadReportUrl(jobId: string): string {
  return `${API_BASE}/admin/imports/jobs/${jobId}/report.csv`;
}
