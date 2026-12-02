"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteData } from "@/data/siteData";
import { WorldMap } from "@/components/ui/WorldMap";
import { Truck, Ship, Plane, Globe, ArrowRight, Sparkles } from "lucide-react";

export function LogisticsTargetMarkets({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();

  const transportModes = [
    {
      title: { en: "Road Freight", es: "Transporte por Carretera" },
      desc: { en: "Pan-European express & Middle East road networks.", es: "Redes terrestres expresas paneuropeas y de Oriente Medio." },
      image: "/logistics-road.jpg",
      icon: Truck
    },
    {
      title: { en: "Sea Freight", es: "Transporte Marítimo" },
      desc: { en: "FCL & LCL containerized global sea shipping lines.", es: "Líneas de transporte marítimo global en contenedores FCL y LCL." },
      image: "/logistics-sea.jpg",
      icon: Ship
    },
    {
      title: { en: "Air Freight", es: "Transporte Aéreo" },
      desc: { en: "Priority express air cargo for high-value luxury goods.", es: "Carga aérea exprés prioritaria para mercancías de lujo de gran valor." },
      image: "/logistics-air.jpg",
      icon: Plane
    },
    {
      title: { en: "Global Hub Network", es: "Red de Centros Globales" },
      desc: { en: "Dubai Bay Square HQ and European supply hubs.", es: "Sede en Dubái Bay Square y centros de suministro en Europa." },
      image: "/logistics-hub.jpg",
      icon: Globe
    }
  ];

  // Dubai Trade Connection Routes for Interactive World Map
  const dubaiTradeRoutes = [
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: 50.1109, lng: 8.6821, label: "Europe (Frankfurt)" }
    },
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: 40.7128, lng: -74.0060, label: "United States (NYC)" }
    },
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: -1.2921, lng: 36.8219, label: "Africa (Nairobi)" }
    },
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: 1.3521, lng: 103.8198, label: "Asia (Singapore)" }
    },
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: -23.5505, lng: -46.6333, label: "South America (Sao Paulo)" }
    },
    {
      start: { lat: 25.2048, lng: 55.2708, label: "Dubai (HQ)" },
      end: { lat: -33.8688, lng: 151.2093, label: "Australia (Sydney)" }
    }
  ];

  return (
    <section className={`${compact ? "py-16" : "py-24"} bg-[#fffdf7] text-[#1f190f] border-t border-[#d4af37]/30`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${compact ? "space-y-12" : "space-y-20"}`}>
        {/* Logistics Capabilities Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-[#faf4e6] border border-[#d4af37]/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8a640f]">
            {t("Global Freight & Supply Chain", "Flete Global y Cadena de Suministro")}
          </span>
          <h2 className="text-3xl font-extrabold sm:text-5xl tracking-tight text-[#1f190f]">
            {t("Logistics & Transport Management", "Gestión de Logística y Transporte")}
          </h2>
          <p className="text-base text-[#4a3c28] font-medium">
            {t(
              "Operating out of our Dubai headquarters in Bay Square and European trade hubs, we coordinate seamless cross-border freight.",
              "Operando desde nuestra sede en Dubái Bay Square y centros logísticos en Europa, coordinamos fletes transfronterizos sin problemas."
            )}
          </p>
        </div>

        {/* 4 Realistic Transport Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {transportModes.map((mode, idx) => {
            const Icon = mode.icon;
            return (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-[#b8860b] flex flex-col justify-between h-[360px]"
              >
                {/* Image Frame */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={mode.image}
                    alt={mode.title.en}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.9]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f190f] via-[#1f190f]/60 to-transparent" />
                </div>

                {/* Top Badge */}
                <div className="relative z-10 p-5 flex justify-between items-center">
                  <div className="h-10 w-10 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#b8860b] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#1f190f]/80 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-[#e5b85c] uppercase tracking-wider border border-white/10">
                    Mode 0{idx + 1}
                  </span>
                </div>

                {/* Content Area */}
                <div className="relative z-10 p-6 space-y-2 text-white">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#e5b85c] transition">
                    {t(mode.title.en, mode.title.es)}
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {t(mode.desc.en, mode.desc.es)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Unified Merged Card Container */}
        <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-8 sm:p-12 shadow-sm space-y-10">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#faf4e6] border border-[#d4af37]/40 px-3.5 py-1 text-[11px] font-bold text-[#8a640f] uppercase tracking-wider">
                <Globe className="h-3.5 w-3.5 text-[#b8860b]" />
                <span>{t("Global Distribution Network", "Red de Distribución Global")}</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1f190f] tracking-tight">
                {t("Target Markets & Distribution Routes", "Mercados Objetivo y Rutas de Distribución")}
              </h3>
              <p className="text-sm sm:text-base text-[#4a3c28] leading-relaxed font-medium">
                {t(
                  "Emanating from our Dubai headquarters in Bay Square and European supply network, connecting Middle East, Europe, United States, Africa, Asia, South America, and Australia.",
                  "Desde nuestra sede en Dubái Bay Square y red de suministro europea, conectando Oriente Medio, Europa, EE. UU., África, Asia, Sudamérica y Australia."
                )}
              </p>

              {/* Regional Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {siteData.logistics.targetMarkets.map((reg) => (
                  <span
                    key={reg}
                    className="rounded-full bg-[#faf4e6] border border-[#d4af37]/30 px-4 py-1.5 text-xs font-extrabold text-[#2c2214]"
                  >
                    {reg}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 text-left lg:text-right space-y-3">
              <div>
                <span className="text-4xl sm:text-5xl font-extrabold text-[#b8860b]">40+</span>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#8a640f]">
                  {t("Years Family Logistics Legacy", "Años de Legado Logístico Familiar")}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#b8860b] via-[#d4af37] to-[#e5b85c] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#1f190f] shadow-md transition hover:scale-105"
              >
                <span>{t("Check Shipping Routes", "Consultar Rutas de Envío")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Merged Light World Map Canvas */}
          <div className="pt-2">
            <WorldMap dots={dubaiTradeRoutes} lineColor="#D4AF37" theme="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
