import { useEffect, useState } from 'react';
import { analyticsAvailable, getConsent, openCookiePreferences, saveConsent, startAnalytics } from '../../services/analytics';

export function CookieConsent() {
  const [open, setOpen] = useState(() => analyticsAvailable && getConsent() === null);
  useEffect(() => {
    startAnalytics();
    const show = () => setOpen(true);
    window.addEventListener('paisaro:cookie-preferences', show);
    return () => window.removeEventListener('paisaro:cookie-preferences', show);
  }, []);
  const choose = (value: 'accepted' | 'rejected') => {
    saveConsent(value);
    setOpen(false);
  };
  if (!analyticsAvailable) return null;
  return (
    <>
      {!open && <button type="button" onClick={openCookiePreferences} className="fixed bottom-3 left-3 z-40 rounded-full border border-[#DCE4DC] bg-white px-3 py-2 text-xs font-semibold text-[#103E30] shadow-sm">Cookie preferences</button>}
      {open && <section aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl rounded-2xl border border-[#DCE4DC] bg-white p-5 text-[#101C16] shadow-xl sm:p-6">
        <h2 className="font-display text-lg font-bold">Your privacy choices</h2>
        <p className="mt-2 text-sm leading-relaxed">We use essential services to keep Paisaro working. With your permission, Google Analytics helps us understand visits and feature usage. Optional analytics is not required to join the waitlist.</p>
        <a href="/privacy" className="mt-2 inline-block text-sm text-[#103E30] underline">Privacy Policy</a>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => choose('rejected')} className="min-h-11 rounded-xl bg-[#103E30] px-3 py-2 text-sm font-semibold text-white">Reject analytics</button>
          <button type="button" onClick={() => choose('accepted')} className="min-h-11 rounded-xl bg-[#103E30] px-3 py-2 text-sm font-semibold text-white">Accept analytics</button>
        </div>
      </section>}
    </>
  );
}
