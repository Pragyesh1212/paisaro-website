import { useHomeCopy, useIsHomepagePreview } from '../components/content/HomeCopyContext';
import { trackEvent } from '../services/analytics';
import React, { useRef, useState } from 'react';
import {
  Turnstile,
  type TurnstileInstance,
} from '@marsidev/react-turnstile';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { PaisaroFlowBackdrop } from '../components/common/PaisaroMotif';
import { submitEarlyAccess } from '../services/waitlistApi';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TURNSTILE_SITE_KEY = (
  import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''
).trim();

export const EarlyAccess: React.FC = () => {
  const copy = useHomeCopy('early-access');
  const isPreview = useIsHomepagePreview();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const [submittedName, setSubmittedName] =
    useState<string | null>(null);

  const [submittedEmail, setSubmittedEmail] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formError, setFormError] =
    useState<string | null>(null);

  const [marketingConsent, setMarketingConsent] =
    useState(false);

  const submittingRef = useRef(false);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const [turnstileToken, setTurnstileToken] =
    useState<string | null>(null);

  const [verificationError, setVerificationError] =
    useState<string | null>(null);

  const validate = () => {
    const nextErrors: {
      name?: string;
      email?: string;
    } = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.name =
        'Please enter your name (at least 2 characters).';
    } else if (trimmedName.length > 100) {
      nextErrors.name =
        'Please enter a name with no more than 100 characters.';
    }

    if (
      trimmedEmail.length > 254 ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      nextErrors.email =
        'Please enter a valid email address.';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (isPreview || submittingRef.current) return;

    setFormError(null);

    if (!validate()) return;

    if (!turnstileToken) {
      setVerificationError(
        'Please complete the security verification.',
      );
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    let registrationSucceeded = false;

    try {
      const result = await submitEarlyAccess({
        name: trimmedName,
        email: trimmedEmail,
        marketingConsent,
        turnstileToken,
      });

      if (result.ok) {
        registrationSucceeded = true;
        trackEvent('generate_lead');

        setSubmittedName(trimmedName);
        setSubmittedEmail(trimmedEmail);

        setName('');
        setEmail('');
        setMarketingConsent(false);
        setErrors({});
        setVerificationError(null);

        return;
      }

      if (result.code === 'EMAIL_ALREADY_REGISTERED') {
        setErrors((prev) => ({
          ...prev,
          email: result.message,
        }));
      } else {
        setFormError(result.message);
      }
    } catch {
      setFormError(
        'Something went wrong. Please try again later.',
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
      setTurnstileToken(null);

      if (!registrationSucceeded) {
        turnstileRef.current?.reset();
      }
    }
  };
  const handleReset = () => {
    setSubmittedName(null);
    setSubmittedEmail(null);
    setName('');
    setEmail('');
    setFormError(null);
    setErrors({});
    setMarketingConsent(false);
    setTurnstileToken(null);
    setVerificationError(null);
  };

  return (
    <section
      id="early-access"
      className="bg-[#F6F8F4] pt-4 pb-20 sm:pt-6 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[#103E30] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-white shadow-[0_22px_58px_rgba(16,62,48,0.18)]">

            {/* Unified Paisaro dark financial-flow backdrop */}
            <PaisaroFlowBackdrop tone="dark" />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">

              {/* Left CTA copy */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-bold tracking-[0.14em] text-[#B8F47C]">
                  Early access · Join the waitlist
                </p>

                <h2 className="font-display paisaro-section-title font-extrabold text-white">{copy.heading}</h2>

                <p className="max-w-lg text-base leading-relaxed text-[#E4EFEA]">{copy.intro}</p>

                <p className="text-xs leading-relaxed text-[#D6E6DF] max-w-md pt-2">
                  Join our early access community and be among
                  the first to know when Paisaro becomes
                  available. Your name and email will be stored
                  to manage your registration.
                </p>
              </div>

              {/* Right contrasting form panel */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white p-6 sm:p-8 text-[#101C16] shadow-[0_18px_44px_rgba(0,0,0,0.2)]">

                  {submittedName && submittedEmail ? (

                    /* Successful registration panel */
                    <div
                      role="status"
                      aria-live="polite"
                      className="space-y-4 py-2"
                    >
                      <div className="flex items-start gap-3.5">
                        <CheckCircle2
                          className="h-6 w-6 shrink-0 text-[#1B6B5C] mt-0.5"
                          aria-hidden="true"
                        />

                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg font-extrabold text-[#101C16]">
                            You're on the list, {submittedName}!
                          </h3>

                          <p className="text-sm leading-relaxed text-[#4A5A51]">
                            Your registration with{' '}
                            <span className="font-semibold text-[#101C16] break-all">
                              {submittedEmail}
                            </span>{' '}
                            is successful. You're now part of the
                            Paisaro early access community.
                            We'll keep you informed about your
                            early access invitation.
                          </p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#DCE4DC] bg-[#F6F8F4] px-4.5 py-2 text-sm font-semibold text-[#103E30] hover:bg-[#E1E7E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
                        >
                          Back to registration
                        </button>
                      </div>
                    </div>

                  ) : (

                    /* Early access registration form */
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      aria-busy={isSubmitting}
                      className="space-y-5"
                    >

                      {/* Full name */}
                      <div>
                        <label
                          htmlFor="early-access-name"
                          className="block text-sm font-semibold text-[#101C16]"
                        >
                          Full name
                        </label>

                        <input
                          id="early-access-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Aarav Sharma"
                          value={name}
                          disabled={isSubmitting}
                          maxLength={100}
                          required
                          onChange={(e) => {
                            setName(e.target.value);
                            setFormError(null);

                            if (errors.name) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.name;
                                return next;
                              });
                            }
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name
                              ? 'early-access-name-error'
                              : undefined
                          }
                          className={`mt-1.5 block w-full min-h-[48px] rounded-xl border px-4 py-2.5 text-sm text-[#101C16] placeholder:text-[#56665D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#103E30]/15 disabled:cursor-not-allowed disabled:opacity-70 ${errors.name
                              ? 'border-[#B91C1C] bg-[#FEF2F2]/50'
                              : 'border-[#C8D4C8] bg-[#F6F8F4] focus:border-[#103E30] focus:bg-white'
                            }`}
                        />

                        {errors.name && (
                          <p
                            id="early-access-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]"
                          >
                            <AlertCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Email address */}
                      <div>
                        <label
                          htmlFor="early-access-email"
                          className="block text-sm font-semibold text-[#101C16]"
                        >
                          Email address
                        </label>

                        <input
                          id="early-access-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          disabled={isSubmitting}
                          maxLength={254}
                          required
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setFormError(null);

                            if (errors.email) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.email;
                                return next;
                              });
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email
                              ? 'early-access-email-error'
                              : undefined
                          }
                          className={`mt-1.5 block w-full min-h-[48px] rounded-xl border px-4 py-2.5 text-sm text-[#101C16] placeholder:text-[#56665D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#103E30]/15 disabled:cursor-not-allowed disabled:opacity-70 ${errors.email
                              ? 'border-[#B91C1C] bg-[#FEF2F2]/50'
                              : 'border-[#C8D4C8] bg-[#F6F8F4] focus:border-[#103E30] focus:bg-white'
                            }`}
                        />

                        {errors.email && (
                          <p
                            id="early-access-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]"
                          >
                            <AlertCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                        <p className="text-xs leading-relaxed text-[#4A5A51]">
  By joining the waitlist, you confirm that you are
  at least 18 years old and agree to our{' '}
  <a
    href="/terms"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#103E30] underline underline-offset-2"
  >
    Terms of Use
  </a>
  . Learn how we handle your information in our{' '}
  <a
    href="/privacy"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#103E30] underline underline-offset-2"
  >
    Privacy Policy
  </a>
  .
</p>
                      {/* Optional marketing consent */}
                      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A5A51]">
                        <input
                          type="checkbox"
                          name="marketingConsent"
                          checked={marketingConsent}
                          disabled={isSubmitting}
                          onChange={(e) =>
                            setMarketingConsent(e.target.checked)
                          }
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#103E30] disabled:cursor-not-allowed"
                        />

                        <span>
                          I'd also like to receive Paisaro news,
                          product updates and financial tips.
                          (Optional)
                        </span>
                      </label>
                      {/* Cloudflare security verification */}
                      <div className="space-y-2">
                        {isPreview ? (
                          <p className="rounded-xl border border-[#DCE4DC] bg-[#F6F8F4] p-3 text-xs text-[#103E30]">Security verification is disabled in draft preview.</p>
                        ) : TURNSTILE_SITE_KEY ? (
                          <Turnstile
                            ref={turnstileRef}
                            siteKey={TURNSTILE_SITE_KEY}
                            options={{
                              theme: 'light',
                              size: 'flexible',
                              action: 'waitlist',
                              retry: 'auto',
                              refreshExpired: 'auto',
                            }}
                            onSuccess={(token) => {
                              setTurnstileToken(token);
                              setVerificationError(null);
                            }}
                            onExpire={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Verification expired. Please verify again.',
                              );
                            }}
                            onError={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Security verification failed. Please try again.',
                              );
                            }}
                            onTimeout={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Security verification timed out. Please try again.',
                              );
                            }}
                          />
                        ) : (
                          <p
                            role="alert"
                            className="text-xs font-medium text-red-700"
                          >
                            Security verification is temporarily unavailable.
                          </p>
                        )}

                        {verificationError && (
                          <div
                            role="alert"
                            className="space-y-2 text-xs font-medium text-red-700"
                          >
                            <p>{verificationError}</p>

                            <button
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => {
                                setTurnstileToken(null);
                                setVerificationError(null);
                                turnstileRef.current?.reset();
                              }}
                              className="font-semibold text-[#103E30] underline underline-offset-2"
                            >
                              Retry verification
                            </button>
                          </div>
                        )}

                        <p className="text-[11px] leading-relaxed text-[#66756C]">
                          Protected by Cloudflare Turnstile to prevent
                          automated registrations.
                        </p>
                      </div>{/* Cloudflare security verification */}
                      {/* <div className="space-y-2">
                        {TURNSTILE_SITE_KEY ? (
                          <Turnstile
                            ref={turnstileRef}
                            siteKey={TURNSTILE_SITE_KEY}
                            options={{
                              theme: 'light',
                              size: 'flexible',
                              action: 'waitlist',
                              retry: 'auto',
                              refreshExpired: 'auto',
                            }}
                            onSuccess={(token) => {
                              setTurnstileToken(token);
                              setVerificationError(null);
                            }}
                            onExpire={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Verification expired. Please verify again.',
                              );
                            }}
                            onError={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Security verification failed. Please try again.',
                              );
                            }}
                            onTimeout={() => {
                              setTurnstileToken(null);
                              setVerificationError(
                                'Security verification timed out. Please try again.',
                              );
                            }}
                          />
                        ) : (
                          <p
                            role="alert"
                            className="text-xs font-medium text-red-700"
                          >
                            Security verification is temporarily unavailable.
                          </p>
                        )}

                        {verificationError && (
                          <div
                            role="alert"
                            className="space-y-2 text-xs font-medium text-red-700"
                          >
                            <p>{verificationError}</p>

                            <button
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => {
                                setTurnstileToken(null);
                                setVerificationError(null);
                                turnstileRef.current?.reset();
                              }}
                              className="font-semibold text-[#103E30] underline underline-offset-2"
                            >
                              Retry verification
                            </button>
                          </div>
                        )}

                        <p className="text-[11px] leading-relaxed text-[#66756C]">
                          Protected by Cloudflare Turnstile to prevent
                          automated registrations.
                        </p>
                      </div> */}
                      {/* General API error */}
                      {formError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />

                          <span>{formError}</span>
                        </div>
                      )}

                      {/* Submit button */}
                      <button
                        type="submit"
                        disabled={isPreview || isSubmitting ||
                          !turnstileToken ||
                          !TURNSTILE_SITE_KEY
                        }
                        aria-busy={isSubmitting}
                        className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#103E30] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(16,62,48,0.18)] transition-all duration-150 hover:bg-[#17513F] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <LoaderCircle
                              className="h-4 w-4 animate-spin motion-reduce:animate-none"
                              aria-hidden="true"
                            />
                            Joining the waitlist...
                          </>
                        ) : (
                          <>
                            Join the waitlist
                            <ArrowRight
                              className="h-4 w-4 text-[#B8F47C] transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>

                      {/* Registration notice */}
                      <p className="text-center text-[11.5px] font-medium text-[#4A5A51]">
                        No payment required. Join our early
                        access community.
                      </p>

                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
