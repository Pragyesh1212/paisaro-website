import { useGlobalCopy, safeContentLink } from '../content/GlobalCopy';
import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';
import { PaisaroLogo } from '../common/PaisaroLogo';

export const Footer: React.FC = () => {
  const copy = useGlobalCopy('global-footer');
  const link = (key:string) => safeContentLink(copy(key));
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2D23] text-white border-t border-white/12">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={link("f0")}
              aria-label="Back to top"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8F47C]"
            >
              <PaisaroLogo variant="light" size="md" />
            </a>
            <div className="space-y-1.5">
              <p className="font-display text-xl font-bold tracking-tight text-[#B8F47C]">{copy("f1")}</p>
              <p className="text-sm font-medium text-white">{copy("f2")}</p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#E4EFEA]">{copy("f3")}<span className="font-hindi">{copy("f4")}</span>{copy("f5")}</p>
            <p className="text-xs leading-relaxed text-[#CDE0D7] max-w-sm pt-1">{copy("f6")}</p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-sm font-bold text-white">{copy("f7")}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4EFEA]">
                <li>
                  <a
                    href={link("f8")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f9")}</a>
                </li>
                <li>
                  <a
                    href={link("f10")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f11")}</a>
                </li>
                <li>
                  <a
                    href={link("f12")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f13")}</a>
                </li>
                <li>
                  <a
                    href={link("f14")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f15")}</a>
                </li>
                <li>
                  <a
                    href={link("f16")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f17")}</a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-sm font-bold text-white">{copy("f18")}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4EFEA]">
                <li><a href={link("f19")} className="inline-block py-1 hover:text-[#B8F47C] transition-colors">{copy("f20")}</a></li>
                <li><a href={link("f21")} className="inline-block py-1 hover:text-[#B8F47C] transition-colors">{copy("f22")}</a></li>
                <li><a href={link("f23")} className="inline-block py-1 hover:text-[#B8F47C] transition-colors">{copy("f24")}</a></li>
                <li><a href={link("f25")} className="inline-block py-1 hover:text-[#B8F47C] transition-colors">{copy("f26")}</a></li>
                <li>
                  <a
                    href={link("f27")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f28")}</a>
                </li>
                <li>
                  <a
                    href={link("f29")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f30")}</a>
                </li>
                <li>
                  <a
                    href={link("f31")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f32")}</a>
                </li>
                <li>
                  <a
                    href={link("f33")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f34")}</a>
                </li>
                <li>
                  <a
                    href={link("f35")}
                    className="inline-block py-1 hover:text-[#B8F47C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >{copy("f36")}</a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-sm font-bold text-white">{copy("f37")}</h2>
              <div className="mt-4 space-y-3.5 text-sm text-[#E4EFEA]">
                <p className="leading-relaxed">{copy("f38")}</p>
                <div className="flex flex-col items-start gap-1">
                  <a
                    href={link("f39")}
                    className="inline-flex items-center gap-2 py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />{copy("f40")}</a>
                  <a
                    href={link("f41")}
                    className="inline-flex items-center gap-2 py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                  >
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />{copy("f42")}</a>
                </div>
                <div className="space-y-2 text-xs">
                  <p className="font-semibold text-white">{copy("f43")}</p>
                  <a href={link("f44")} className="block break-all hover:text-[#B8F47C] hover:underline">{copy("f45")}</a>
                  <a href={link("f46")} className="block break-all hover:text-[#B8F47C] hover:underline">{copy("f47")}</a>
                  <a href={link("f48")} className="block break-all hover:text-[#B8F47C] hover:underline">{copy("f49")}</a>
                </div>
                <a
                  href={link("f50")}
                  className="inline-flex items-center py-1 text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
                >{copy("f51")}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/12 pt-8">
  <div className="flex flex-col gap-5 text-xs text-[#CDE0D7] sm:flex-row sm:items-center sm:justify-between">
    <p>{copy("f52")} {currentYear}{copy("f53")}</p>

    <nav
      aria-label="Legal navigation"
      className="flex flex-wrap items-center gap-x-6 gap-y-3"
    >
      <a
        href={link("f54")}
        className="transition-colors hover:text-[#B8F47C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C]"
      >{copy("f55")}</a>

      <a
        href={link("f56")}
        className="transition-colors hover:text-[#B8F47C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C]"
      >{copy("f57")}</a>
    </nav>
  </div>

  <p className="mt-5 text-xs leading-relaxed text-[#CDE0D7]">{copy("f58")}</p>
</div>
      </div>
    </footer>
  );
};
