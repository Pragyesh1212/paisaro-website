import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { PaisaroFlowBackdrop } from '../components/common/PaisaroMotif';

interface EarlyAccessPayload {
  name: string;
  email: string;
}

interface EarlyAccessResult {
  ok: boolean;
  mode: 'local-demo';
  submittedAt: string;
}

/**
 * Isolated submission handler so a real backend waitlist endpoint can replace
 * this local frontend demonstration cleanly when infrastructure is connected.
 */
async function submitEarlyAccessDemo(payload: EarlyAccessPayload): Promise<EarlyAccessResult> {
  void payload;
  return {
    ok: true,
    mode: 'local-demo',
    submittedAt: new Date().toISOString(),
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EarlyAccess: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const validate = () => {
    const nextErrors: { name?: string; email?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const res = await submitEarlyAccessDemo({ name: trimmedName, email: trimmedEmail });

    if (res.ok) {
      setSubmittedName(trimmedName);
      setSubmittedEmail(trimmedEmail);
      setName('');
      setEmail('');
      setErrors({});
    }
  };

  const handleResetDemo = () => {
    setSubmittedName(null);
    setSubmittedEmail(null);
  };

  return (
    <section id="early-access" className="bg-[#F6F8F4] pt-4 pb-20 sm:pt-6 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[#103E30] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-white shadow-[0_22px_58px_rgba(16,62,48,0.18)]">
            {/* Unified Paisaro dark financial-flow backdrop */}
            <PaisaroFlowBackdrop tone="dark" />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left CTA copy */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-bold tracking-[0.14em] text-[#B8F47C]">
                  Early access preview · Local frontend demo
                </p>
                <h2 className="font-display paisaro-section-title font-extrabold text-white">
                  A better relationship with money starts today.
                </h2>
                <p className="max-w-lg text-base leading-relaxed text-[#E4EFEA]">
                  Be among the first to experience a simpler, smarter way to manage your money.
                </p>
                <p className="text-xs leading-relaxed text-[#D6E6DF] max-w-md pt-2">
                  Pre-launch notice: No backend service is connected to this preview website yet.
                  Submitting this form runs a local validation demonstration in your browser and
                  does not transmit or store your email on a server.
                </p>
              </div>

              {/* Right contrasting form panel */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-white p-6 sm:p-8 text-[#101C16] shadow-[0_18px_44px_rgba(0,0,0,0.2)]">
                  {submittedName && submittedEmail ? (
                    <div role="status" aria-live="polite" className="space-y-4 py-2">
                      <div className="flex items-start gap-3.5">
                        <CheckCircle2
                          className="h-6 w-6 shrink-0 text-[#1B6B5C] mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg font-extrabold text-[#101C16]">
                            Local preview verified for {submittedName}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#4A5A51]">
                            Your details (
                            <span className="font-semibold text-[#101C16]">{submittedEmail}</span>)
                            passed client-side validation. Because no backend is connected to this
                            pre-launch demo yet, you have not been registered on a live waitlist.
                          </p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleResetDemo}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#DCE4DC] bg-[#F6F8F4] px-4.5 py-2 text-sm font-semibold text-[#103E30] hover:bg-[#E1E7E1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
                        >
                          Test form again
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                          onChange={(e) => {
                            setName(e.target.value);

                            if (errors.name) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.name;
                                return next;
                              });
                            }
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'early-access-name-error' : undefined}
                          className={`mt-1.5 block w-full min-h-[48px] rounded-xl border px-4 py-2.5 text-sm text-[#101C16] placeholder:text-[#56665D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#103E30]/15 ${
                            errors.name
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
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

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
                          onChange={(e) => {
                            setEmail(e.target.value);

                            if (errors.email) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.email;
                                return next;
                              });
                            }
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'early-access-email-error' : undefined}
                          className={`mt-1.5 block w-full min-h-[48px] rounded-xl border px-4 py-2.5 text-sm text-[#101C16] placeholder:text-[#56665D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#103E30]/15 ${
                            errors.email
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
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#103E30] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(16,62,48,0.18)] transition-all duration-150 hover:bg-[#17513F] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
                      >
                        Join the waitlist
                        <ArrowRight
                          className="h-4 w-4 text-[#B8F47C] transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <p className="text-center text-[11.5px] font-medium text-[#4A5A51]">
                        Frontend demonstration only · Ready to connect to a real waitlist backend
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
