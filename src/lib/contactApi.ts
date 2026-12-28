import { BRAND_CONFIG } from '../config/brand';

export interface ContactFormPayload {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  service: string;
  message: string;
  language: 'bn' | 'en';
  submittedAt: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: 'demo' | 'live';
  referenceId: string;
  error?: string;
}

/**
 * Clean backend-ready submission handler.
 * When `BRAND_CONFIG.integration.isDemoMode` is true (or endpoint is empty),
 * it simulates a network request and stores the payload in sessionStorage for inspection.
 * To connect a real backend later, set `contactApiEndpoint` and `isDemoMode: false` in `src/config/brand.ts`.
 */
export async function submitContactInquiry(
  payload: ContactFormPayload
): Promise<ContactSubmissionResult> {
  const { isDemoMode, contactApiEndpoint } = BRAND_CONFIG.integration;

  if (isDemoMode || !contactApiEndpoint) {
    await new Promise((resolve) => setTimeout(resolve, 650));

    const referenceId = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    try {
      const existingRaw = window.sessionStorage.getItem('dgs_demo_inquiries');
      const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
      existing.push({ referenceId, ...payload });
      window.sessionStorage.setItem('dgs_demo_inquiries', JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }

    return {
      ok: true,
      mode: 'demo',
      referenceId,
    };
  }

  try {
    const response = await fetch(contactApiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: 'live',
        referenceId: '',
        error: `Request failed with status ${response.status}`,
      };
    }

    const data = (await response.json().catch(() => ({}))) as { id?: string };
    return {
      ok: true,
      mode: 'live',
      referenceId: data.id ?? `LIVE-${Date.now()}`,
    };
  } catch (err) {
    return {
      ok: false,
      mode: 'live',
      referenceId: '',
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}
