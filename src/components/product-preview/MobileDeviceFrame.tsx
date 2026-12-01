import React from 'react';
import { CalendarDays, Home, PieChart, ReceiptText, Target } from 'lucide-react';
import { ShowcaseTabId } from '../../data/paisaroData';

interface MobileDeviceFrameProps {
  children: React.ReactNode;
  activeNav: ShowcaseTabId;
  onSelectNav?: (tab: ShowcaseTabId) => void;
  statusBarTheme?: 'dark-forest' | 'light';
  size?: 'default' | 'hero';
  ariaLabel: string;
  contentClassName?: string;
}

const MOBILE_NAV_ITEMS: {
  id: ShowcaseTabId;
  label: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Home', Icon: Home },
  { id: 'transactions', label: 'Ledger', Icon: ReceiptText },
  { id: 'budgets', label: 'Budget', Icon: PieChart },
  { id: 'goals', label: 'Goals', Icon: Target },
  { id: 'calendar', label: 'Bills', Icon: CalendarDays },
];

/**
 * Shared Paisaro flagship mobile device hardware & app shell.
 * Ensures every mobile preview across the Hero and Product Showcase shares
 * identical proportions, bevels, glass reflection, status bar, and tab navigation.
 */
export const MobileDeviceFrame: React.FC<MobileDeviceFrameProps> = ({
  children,
  activeNav,
  onSelectNav,
  statusBarTheme = 'light',
  size = 'default',
  ariaLabel,
  contentClassName = '',
}) => {
  const isDarkStatus = statusBarTheme === 'dark-forest';
  const widthClass = 'w-[min(100%,336px)]';

  return (
    <div className={`relative mx-auto ${widthClass}`}>
      {/* Precision physical side buttons */}
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -left-[3px] top-24 h-7 w-[3px] rounded-l bg-[#283630]"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -left-[3px] top-35 h-12 w-[3px] rounded-l bg-[#283630]"
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -right-[3px] top-31 h-14 w-[3px] rounded-r bg-[#283630]"
      />

      {/* Outer dark-titanium hardware bezel with realistic layered elevation */}
      <div
        className="relative rounded-[48px] bg-[#0F1B15] p-[8px] shadow-[0_34px_82px_rgba(16,28,22,0.22),0_12px_28px_rgba(16,62,48,0.13),inset_0_0_0_1px_rgba(255,255,255,0.22)]"
        role="region"
        aria-label={ariaLabel}
      >
        {/* Subtle inner screen gasket border */}
        <div className="relative rounded-[40px] bg-[#F6F8F4] ring-1 ring-black/10 overflow-hidden">
          {/* Diagonal glass specular reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 phone-screen-reflection"
          />

          {/* Unified top status bar & Dynamic Island */}
          <div
            className={`relative z-10 flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-semibold ${
              isDarkStatus
                ? 'bg-[#103E30] text-[#E4EFEA]'
                : 'bg-white text-[#101C16] border-b border-[#DCE4DC]'
            }`}
          >
            <span className="tabular-nums pl-1">9:41</span>
            <div
              className={`h-[18px] w-[76px] rounded-full flex items-center justify-end pr-2 ${
                isDarkStatus ? 'bg-[#081A14]' : 'bg-[#101C16]'
              }`}
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-[#1F4236]" />
            </div>
            <span
              className={`tabular-nums pr-1 ${
                isDarkStatus ? 'text-[#D6E6DF]' : 'text-[#4A5A51]'
              }`}
            >
              5G · 94%
            </span>
          </div>

          {/* Screen body */}
          <div className={`relative z-10 bg-[#F6F8F4] ${contentClassName}`}>{children}</div>

          {/* Unified mobile bottom tab bar + gesture pill */}
          <div className="relative z-10 border-t border-[#DCE4DC] bg-white px-2 pt-2.5 pb-2">
            <div className="grid grid-cols-5 text-center">
              {MOBILE_NAV_ITEMS.map(({ id, label, Icon }) => {
                const isActive = activeNav === id;
                const baseClasses = `flex flex-col items-center gap-0.5 rounded-lg py-1.5 transition-colors ${
                  isActive ? 'text-[#103E30]' : 'text-[#4A5A51]'
                }`;

                if (onSelectNav) {
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectNav(id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`${baseClasses} min-h-[42px] justify-center hover:text-[#101C16] focus-visible:outline-2 focus-visible:outline-[#103E30]`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className={`text-[9.5px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                        {label}
                      </span>
                    </button>
                  );
                }

                return (
                  <div key={id} className={baseClasses}>
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className={`text-[9px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div
              className="mx-auto mt-2 h-1 w-24 rounded-full bg-[#101C16]/20"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
