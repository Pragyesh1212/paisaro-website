import React from 'react';
import { Download, Eye, KeyRound, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { PRIVACY_PRINCIPLES } from '../data/paisaroData';

const PRINCIPLE_ICONS = [KeyRound, UserCheck, Eye, ShieldCheck, Lock, Download];

export const Privacy: React.FC = () => {
  return (
    <section id="privacy" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#DCE4DC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left visual privacy story & geometric data-control diagram */}
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              Intended privacy principles
            </p>
            <h2 className="font-display paisaro-section-title font-extrabold text-[#101C16]">
              Your money is personal. So is your data.
            </h2>
            <p className="text-base leading-relaxed text-[#4A5A51]">
              Trust in personal finance is built through restraint—never asking for banking
              passwords, explaining every permission plainly, and giving you control over your
              records.
            </p>

            {/* Geometric Shield & Data-Control Architecture Diagram */}
            <div className="rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-bold text-[#103E30]">
                  Intended privacy boundary
                </p>
                <span className="text-[11.5px] font-medium text-[#4A5A51]">
                  Pre-launch design principle
                </span>
              </div>

              <svg
                viewBox="0 0 360 154"
                fill="none"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram showing user controls and transparent permissions separated from banking passwords and UPI PINs"
              >
                {/* Left node: Your records */}
                <rect
                  x="4"
                  y="20"
                  width="102"
                  height="112"
                  rx="16"
                  fill="#FFFFFF"
                  stroke="#DCE4DC"
                />
                <circle cx="55" cy="54" r="16" fill="#F6F8F4" stroke="#DCE4DC" />
                <path
                  d="M49 54L53 58L62 49"
                  stroke="#103E30"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="55"
                  y="90"
                  textAnchor="middle"
                  fill="#101C16"
                  fontSize="11"
                  fontWeight="700"
                >
                  You control
                </text>
                <text x="55" y="106" textAnchor="middle" fill="#4A5A51" fontSize="9.5" fontWeight="500">
                  Export &amp; delete
                </text>

                {/* Connecting line 1 */}
                <path
                  d="M106 76H134"
                  stroke="#1B6B5C"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />

                {/* Center shield node: Paisaro boundary */}
                <rect x="134" y="14" width="92" height="124" rx="18" fill="#103E30" />
                <path
                  d="M180 38L198 45V62C198 73.5 190.4 83.2 180 87C169.6 83.2 162 73.5 162 62V45L180 38Z"
                  fill="#0B2D23"
                  stroke="#B8F47C"
                  strokeWidth="2"
                />
                <path
                  d="M174 62L178.2 66.2L187 57.5"
                  stroke="#B8F47C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="180"
                  y="108"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  Clear consent
                </text>
                <text x="180" y="122" textAnchor="middle" fill="#B8F47C" fontSize="9.5" fontWeight="600">
                  No data resale
                </text>

                {/* Blocked line 2 */}
                <path d="M226 76H254" stroke="#C8D4C8" strokeWidth="1.6" />
                <circle cx="240" cy="76" r="8" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="1.5" />
                <path
                  d="M237 73L243 79M243 73L237 79"
                  stroke="#B91C1C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Right node: Never requested */}
                <rect
                  x="254"
                  y="20"
                  width="102"
                  height="112"
                  rx="16"
                  fill="#FFFFFF"
                  stroke="#DCE4DC"
                />
                <text
                  x="305"
                  y="56"
                  textAnchor="middle"
                  fill="#101C16"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  Never asked
                </text>
                <text x="305" y="76" textAnchor="middle" fill="#4A5A51" fontSize="9.5" fontWeight="500">
                  Bank passwords
                </text>
                <text x="305" y="92" textAnchor="middle" fill="#4A5A51" fontSize="9.5" fontWeight="500">
                  UPI PINs
                </text>
                <text x="305" y="108" textAnchor="middle" fill="#4A5A51" fontSize="9.5" fontWeight="500">
                  ATM PINs
                </text>
              </svg>

              <p className="text-xs leading-relaxed text-[#4A5A51]">
                These represent Paisaro&apos;s intended product and privacy principles during
                development. Full privacy documentation will be published before public launch.
              </p>
            </div>
          </Reveal>

          {/* Right 6 principles in clean structured cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PRIVACY_PRINCIPLES.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length] ?? ShieldCheck;
              return (
                <Reveal
                  key={principle.title}
                  delay={idx * 0.02}
                  className="rounded-2xl border border-[#DCE4DC] bg-[#F6F8F4] p-6 space-y-3 transition-colors hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#DCE4DC] text-[#103E30]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-[#101C16]">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5A51]">{principle.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
