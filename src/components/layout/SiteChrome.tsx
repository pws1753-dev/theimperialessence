"use client";

import dynamic from "next/dynamic";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollRestoration } from "@/components/animations/ScrollRestoration";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { useInquiryModal } from "@/context/InquiryModalContext";

const InquiryModal = dynamic(
  () => import("@/components/ui/InquiryModal").then((mod) => mod.InquiryModal),
  { ssr: false }
);

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { isOpen } = useInquiryModal();

  return (
    <>
      <ScrollRestoration />
      <ScrollProgress />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppWidget />
      {isOpen ? <InquiryModal /> : null}
    </>
  );
}
