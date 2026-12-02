"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteData } from "@/data/siteData";
import { ArrowRight, MapPin, ShieldCheck, Globe2, Building2, PhoneCall } from "lucide-react";

export function HeroSection() {
  const { t } = useLanguage();

  const desktopBannerImage = siteData.heroBanners.desktop[0].image;
  const mobileBannerImage = siteData.heroBanners.mobile[0].image;

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    alt: "Imperial Essence Trading LLC Luxury Banner",
    fill: true,
    sizes: "100vw",
    quality: 80,
    src: desktopBannerImage,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileRest },
  } = getImageProps({
    alt: "Imperial Essence Trading LLC Luxury Banner",
    fill: true,
    sizes: "100vw",
    quality: 80,
    src: mobileBannerImage,
  });

  return (
    <section className="relative w-full overflow-hidden bg-[#fffdf7] pt-20 text-[#1f190f] sm:min-h-[80vh] sm:justify-between lg:min-h-[90vh] lg:pt-24 flex flex-col">
      
      {/* Background Banner Image Container */}
      <div className="absolute inset-x-0 top-20 z-0 h-[125vw] sm:inset-0 sm:h-auto bg-[#fffdf7]">
        <picture className="block relative h-full w-full">
          <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes="100vw" />
          <source srcSet={mobileSrcSet} sizes="100vw" />
          <img
            {...mobileRest}
            alt="Imperial Essence Trading LLC Luxury Banner"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top sm:object-right filter brightness-[0.98] sm:brightness-[0.96] contrast-[1.02]"
          />
        </picture>

        {/* Desktop: Strong Left-to-Right White Gradient Vignette for Text Area */}
        <div className="hidden sm:block absolute inset-y-0 left-0 w-full sm:w-3/4 lg:w-3/5 bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none" />

        {/* Mobile: Smooth 50% Top Merging Soft Overlay - Natural Fade */}
        <div className="block sm:hidden absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-white/95 via-white/60 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[125vw] w-full max-w-7xl flex-col items-start justify-start px-4 pb-0 pt-3 sm:min-h-0 sm:flex-1 sm:justify-center sm:px-6 sm:pt-8 sm:pb-8 lg:px-8">
        
        {/* Main Text Content - Positioned Top Left on Mobile in the Red Box Area */}
        <div className="max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl space-y-2 sm:space-y-4 text-left">
          
          {/* Location Pill Badge */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-[#faf4e6] px-2.5 py-0.5 text-[9px] sm:text-xs font-extrabold text-[#8a640f] shadow-sm backdrop-blur-md self-start">
            <MapPin className="h-2.5 w-2.5 text-[#b8860b]" />
            <span>{t("DUBAI, UAE – Bay Square, Business Bay", "DUBÁI, EAU – Bay Square, Business Bay")}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-lg sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#1f190f] uppercase leading-[1.2] font-sans">
            {t("CONNECTING MARKETS, DELIVERING EXCELLENCE", "CONECTANDO MERCADOS, ENTREGANDO EXCELENCIA")}
          </h1>

          {/* Description */}
          <p className="text-[11px] sm:text-sm font-medium leading-relaxed text-[#4a3c28]">
            {t(
              "Your trusted partner in luxury perfumery, cosmetics, lifestyle products and more, with reliable supply solutions worldwide.",
              "Su socio de confianza en perfumería de lujo, cosméticos, productos de estilo de vida y más, con soluciones de suministro fiables en todo el mundo."
            )}
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 pt-1">
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#e5b85c] text-[#1f190f] hover:brightness-110 px-4 sm:px-6 py-2 sm:py-3 text-[9px] sm:text-xs font-extrabold uppercase tracking-wider shadow-md transition-all duration-300 hover:scale-105"
            >
              <span>{t("EXPLORE CATEGORIES", "EXPLORAR CATEGORÍAS")}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>

            <Link
              href="/our-sourcing"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/95 hover:bg-white text-[#1f190f] px-4 sm:px-6 py-2 sm:py-3 text-[9px] sm:text-xs font-extrabold uppercase tracking-wider shadow-sm transition-all duration-300 hover:border-[#b8860b] hover:text-[#b8860b] hover:scale-105"
            >
              <span>{t("REQUEST SOURCING", "SOLICITAR SOURCING")}</span>
            </Link>
          </div>

        </div>

      </div>

      {/* Bottom Highlights & Metrics Bar */}
      <div className="relative z-10 border-t border-[#d4af37]/30 bg-white/95 py-4 backdrop-blur-xl shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            
            <div className="flex items-center gap-3 border-r border-[#d4af37]/20 pr-4 last:border-0">
              <div className="rounded-xl border border-[#d4af37]/40 bg-[#faf4e6] p-2 text-[#b8860b]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#1f190f]">40+ Years</p>
                <p className="text-[11px] font-semibold text-[#5a4a30]">{t("Family Legacy", "Legado Familiar")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-r border-[#d4af37]/20 pr-4 last:border-0">
              <div className="rounded-xl border border-[#d4af37]/40 bg-[#faf4e6] p-2 text-[#b8860b]">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#1f190f]">Dubai Hub</p>
                <p className="text-[11px] font-semibold text-[#5a4a30]">{t("Bay Square, Business Bay", "Bay Square, Dubái")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-r border-[#d4af37]/20 pr-4 last:border-0">
              <div className="rounded-xl border border-[#d4af37]/40 bg-[#faf4e6] p-2 text-[#b8860b]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#1f190f]">European T1 & T2</p>
                <p className="text-[11px] font-semibold text-[#5a4a30]">{t("Direct Sourcing", "Sourcing Directo")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pr-4">
              <div className="rounded-xl border border-[#d4af37]/40 bg-[#faf4e6] p-2 text-[#b8860b]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#1f190f]">WhatsApp Support</p>
                <p className="text-[11px] font-semibold text-[#5a4a30]">+971 56 393 0666 (24/7)</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
