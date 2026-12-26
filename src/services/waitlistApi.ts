import { waitlistConfig } from './waitlistConfig';
export interface EarlyAccessPayload {
  name: string;
  email: string;
  marketingConsent: boolean;
  turnstileToken: string;
}

export type EarlyAccessResult =
  | { ok: true }
  | {
      ok: false;
      code: string;
      message: string;
    };

export async function submitEarlyAccess(
  payload: EarlyAccessPayload,
): Promise<EarlyAccessResult> {
  const config = waitlistConfig(import.meta.env.VITE_API_BASE_URL, import.meta.env.VITE_TURNSTILE_SITE_KEY, import.meta.env.DEV);
  const apiBaseUrl = config.apiBaseUrl;
  if (!config.configured) {
    return {
      ok: false,
      code: 'CONFIGURATION_ERROR',
      message: 'Registration is temporarily unavailable.',
    };
  }

  if (!payload.turnstileToken) {
    return {
      ok: false,
      code: 'VERIFICATION_REQUIRED',
      message: 'Please complete the security verification.',
    };
  }

  const params = new URLSearchParams(
    window.location.search,
  );

  const controller = new AbortController();

  const timeout = window.setTimeout(
    () => controller.abort(),
    20000,
  );

  try {
    const response = await fetch(
      `${apiBaseUrl}/waitlist`,
      {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        signal: controller.signal,

        body: JSON.stringify({
          name: payload.name.trim(),
          email: payload.email.trim().toLowerCase(),
          marketingConsent: payload.marketingConsent,
          turnstileToken: payload.turnstileToken,
          source: 'website',

          utmSource: params
            .get('utm_source')
            ?.slice(0, 100),

          utmMedium: params
            .get('utm_medium')
            ?.slice(0, 100),

          utmCampaign: params
            .get('utm_campaign')
            ?.slice(0, 150),
        }),
      },
    );

    const data = await response.json().catch(() => null);

    if (
      response.status === 201 &&
      data?.success === true
    ) {
      return { ok: true };
    }

    if (
      response.status === 409 &&
      data?.code === 'EMAIL_ALREADY_REGISTERED'
    ) {
      return {
        ok: false,
        code: 'EMAIL_ALREADY_REGISTERED',
        message: "You're already on the Paisaro waitlist!",
      };
    }

    if (data?.code === 'VERIFICATION_FAILED') {
      return {
        ok: false,
        code: 'VERIFICATION_FAILED',
        message:
          'Security verification failed. Please try again.',
      };
    }

    if (data?.code === 'VERIFICATION_UNAVAILABLE') {
      return {
        ok: false,
        code: 'VERIFICATION_UNAVAILABLE',
        message:
          'Security verification is temporarily unavailable. Please try again.',
      };
    }

    if (response.status === 429) {
      return {
        ok: false,
        code: 'RATE_LIMITED',
        message:
          'Too many requests. Please wait a minute and try again.',
      };
    }

    if (response.status === 400) {
      return {
        ok: false,
        code: 'VALIDATION_ERROR',
        message:
          'Please check your details and try again.',
      };
    }

    return {
      ok: false,
      code: 'SERVER_ERROR',
      message:
        'Something went wrong. Please try again later.',
    };
  } catch {
    if (controller.signal.aborted) {
      return {
        ok: false,
        code: 'TIMEOUT',
        message:
          'The request timed out. Your registration may have been saved. Please try again to check.',
      };
    }

    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message:
        'Unable to connect to Paisaro. Please check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timeout);
  }
}