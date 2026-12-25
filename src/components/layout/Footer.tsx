import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';
import { PaisaroLogo } from '../common/PaisaroLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2D23] text-white border-t border-white/12">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/#top"
              aria-label="Back to top"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8F47C]"
            >
              <PaisaroLogo variant="light" size="md" />
            </a>
            <div className="space-y-1.5">
              <p className="font-display text-xl font-bold tracking-tight text-[#B8F47C]">
                Har paise ka hisaab.
              </p>
              <p className="text-sm font-medium text-white">Manage money. Live better.</p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#E4EFEA]">
              Paisaro (<span className="font-hindi">पैसारो</span>) is an upcoming India-first
              personal money management application built to bring everyday financial clarity to
              salaried professionals, students, freelancers, and households.
            </p>
            <p className="text-xs leading-relaxed text-[#CDE0D7] max-w-sm pt-1">
              Paisaro is not a bank, payment gateway, lending platform, stock broker, or investment
              advisory service.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-sm font-bold text-white">Product</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4EFEA]">
                <li>
                  <a
                    href="/#features"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/#safe-to-spend"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Safe-to-Spend Calculator
                  </a>
                </li>
                <li>
                  <a
                    href="/#product-preview"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    App Preview
                  </a>
                </li>
                <li>
                  <a
                    href="/#how-it-works"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="/#paisaro-ai"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Paisaro AI Concept
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-bold text-white">About &amp; Trust</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4EFEA]">
                <li><a href="/about/" className="inline-block py-1 hover:text-[#B8F47C] transition-colors">About Paisaro</a></li>
                <li><a href="/team" className="inline-block py-1 hover:text-[#B8F47C] transition-colors">Team &amp; Leadership</a></li>
                <li><a href="/blog" className="inline-block py-1 hover:text-[#B8F47C] transition-colors">Blog</a></li>
                <li><a href="/founder/" className="inline-block py-1 hover:text-[#B8F47C] transition-colors">Meet the founder</a></li>
                <li>
                  <a
                    href="/#why-paisaro"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Why Paisaro
                  </a>
                </li>
                <li>
                  <a
                    href="/#privacy"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Privacy Principles
                  </a>
                </li>
                <li>
                  <a
                    href="/#built-for-india"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Built for India
                  </a>
                </li>
                <li>
                  <a
                    href="/#vision"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    Future Vision
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-sm font-bold text-white">Pre-Launch Status</h2>
              <div className="mt-4 space-y-3.5 text-sm text-[#E4EFEA]">
                <p className="leading-relaxed">
                  Currently in pre-launch development with Android planned as the initial platform.
                </p>
                <div className="flex flex-col items-start gap-1">
                  <a
                    href="https://www.linkedin.com/company/paisaro/"
                    className="inline-flex items-center gap-2 py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Paisaro on LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/paisaro.in/"
                    className="inline-flex items-center gap-2 py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Paisaro on Instagram
                  </a>
                </div>
                <div className="space-y-2 text-xs">
                  <p className="font-semibold text-white">Get in touch</p>
                  <a href="mailto:hello@paisaro.co.in" className="block break-all hover:text-[#B8F47C] hover:underline">hello@paisaro.co.in</a>
                  <a href="mailto:support@paisaro.co.in" className="block break-all hover:text-[#B8F47C] hover:underline">support@paisaro.co.in</a>
                  <a href="mailto:privacy@paisaro.co.in" className="block break-all hover:text-[#B8F47C] hover:underline">privacy@paisaro.co.in</a>
                </div>
                <a
                  href="/#early-access"
                  className="inline-flex items-center py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                >
                  Join the waitlist →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/12 pt-8">
  <div className="flex flex-col gap-5 text-xs text-[#CDE0D7] sm:flex-row sm:items-center sm:justify-between">
    <p>
      © {currentYear} Paisaro. All rights reserved.
    </p>

    <nav
      aria-label="Legal navigation"
      className="flex flex-wrap items-center gap-x-6 gap-y-3"
    >
      <a
        href="/privacy"
        className="transition-colors hover:text-[#B8F47C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C]"
      >
        Privacy Policy
      </a>

      <a
        href="/terms"
        className="transition-colors hover:text-[#B8F47C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C]"
      >
        Terms of Use
      </a>
    </nav>
  </div>

  <p className="mt-5 text-xs leading-relaxed text-[#CDE0D7]">
    Paisaro is an upcoming personal money management
    application. Product previews are illustrative.
  </p>
</div>
      </div>
    </footer>
  );
};
