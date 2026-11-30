"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SmoothScrollLink } from "@/components/Common/smooth-scroll-link";

type HeroHeaderProps = {
  locale: AppLocale;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  languageHref?: "/" | "/dashboard" | "/privacy" | "/terms";
  forceGlass?: boolean;
};

export function HeroHeader({
  locale,
  isMenuOpen,
  onToggleMenu,
  languageHref = "/",
  forceGlass,
}: HeroHeaderProps) {
  const switcher = useTranslations("LanguageSwitcher");
  const [hasScrolled, setHasScrolled] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.scrollY > 1;
  });
  const nextLocale: AppLocale = locale === "en" ? "es" : "en";
  const currentLanguageCode =
    locale.charAt(0).toUpperCase() + locale.slice(1).toLowerCase();
  const nextLanguageLabel = switcher(nextLocale);
  const showGlass = hasScrolled || isMenuOpen || forceGlass;

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 1);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9999] transition-all duration-300 ${
        showGlass
          ? "bg-brand-gradient border-b border-white/22 shadow-[0_14px_35px_rgba(1,15,38,0.42)]"
          : "border-b border-transparent bg-transparent"
      }`}
      style={
        showGlass
          ? {
              background:
                "var(--brand-gradient-primary, linear-gradient(270deg, #164780 0%, #001C42 100%))",
            }
          : undefined
      }
    >
      <div className="mx-auto flex h-[74px] w-full max-w-full items-center justify-between px-4 sm:px-5 md:h-[82px] md:px-8">
        <SmoothScrollLink
          href="#home"
          aria-label="AgroTrust home"
          className="shrink-0"
        >
          <Image
            src="/agrotrust_logo.svg"
            alt="AgroTrust"
            width={197}
            height={40}
            className="h-8 w-auto object-contain min-[390px]:h-9 sm:h-10 md:h-12"
            priority
          />
        </SmoothScrollLink>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="https://ag-admin-panel.vercel.app"
            className="hidden h-9 items-center justify-center rounded-[7px] border border-white/35 bg-white/[0.09] px-3 text-[12px] font-medium tracking-[0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_rgba(0,15,35,0.12)] backdrop-blur-md transition-all duration-300 hover:border-white/55 hover:bg-white/[0.16] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_24px_rgba(0,15,35,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 sm:inline-flex sm:h-10 sm:px-4 sm:text-[13px] md:text-sm"
          >
            Login
          </a>

          <Link
            href={languageHref}
            locale={nextLocale}
            aria-label={switcher("goTo", { language: nextLanguageLabel })}
            className="text-lg font-normal text-neutral transition hover:text-neutral/80 sm:text-xl"
          >
            {currentLanguageCode}
          </Link>

          <button
            type="button"
            aria-label={
              isMenuOpen ? switcher("closeMenu") : switcher("openMenu")
            }
            onClick={onToggleMenu}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[7px] border text-neutral transition sm:h-10 sm:w-10 ${
              showGlass
                ? "border-neutral/42 bg-neutral/[0.08] hover:bg-neutral/[0.14]"
                : "border-neutral/55 hover:bg-neutral/10"
            }`}
          >
            {isMenuOpen ? (
              <span className="text-[30px] leading-none">X</span>
            ) : (
              <span className="flex w-4 flex-col gap-1">
                <span className="h-0.5 w-full rounded bg-current" />
                <span className="h-0.5 w-full rounded bg-current" />
                <span className="h-0.5 w-full rounded bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
