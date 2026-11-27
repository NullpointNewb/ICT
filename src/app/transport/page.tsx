"use client";

import { Lightbulb, TrainFront } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { TRANSPORT_TIPS } from "@/data/life";
import { SectionTitle } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { TransportGuide } from "@/components/TransportGuide";
import { SERVICE_BY_ID } from "@/lib/services";

export default function TransportPage() {
  const { t, tr } = useApp();

  return (
    <div>
      <MiniAppHeader icon={TrainFront} color={SERVICE_BY_ID.transport.color} tint="from-sky-100" title={t("transport")} />

      <TransportGuide />

      <SectionTitle icon={Lightbulb}>{t("transportTips")}</SectionTitle>
      <ul className="grid gap-2 sm:grid-cols-3">
        {TRANSPORT_TIPS.map((tip, i) => (
          <li key={i} className="flex gap-2.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 p-3 text-sm">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
            <span className="leading-relaxed ko-keep">{tr(tip)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
