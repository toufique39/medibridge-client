import {
  BadgeCheck,
  Building2,
  CalendarCheck,
} from "lucide-react";

import type { PublicPlatformStats } from "@/types/public";

interface TrustMetricsProps {
  stats: PublicPlatformStats | null;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export function TrustMetricsSection({ stats }: TrustMetricsProps) {
  const metrics = [
    {
      label: "Verified Specialists",
      value: stats
        ? formatNumber(stats.verifiedSpecialists)
        : null,
      icon: BadgeCheck,
    },
    {
      label: "Active Clinics",
      value: stats ? formatNumber(stats.activeClinics) : null,
      icon: Building2,
    },
    {
      label: "Completed Consultations",
      value: stats
        ? formatNumber(stats.completedConsultations)
        : null,
      icon: CalendarCheck,
    },
  ];

  return (
    <section className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-400">
            MediBridge at a Glance
          </span>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Built Around Better Healthcare Access
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Explore verified specialists, available clinics, and completed
            consultations through our growing healthcare platform.
          </p>
        </div>

        {stats ? (
          <div className="grid gap-6 sm:grid-cols-3">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center"
                >
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-400">
                    <Icon size={27} />
                  </div>

                  <p className="mt-5 text-3xl font-bold tracking-tight">
                    {metric.value}
                  </p>

                  <p className="mt-2 text-sm text-slate-300">
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 bg-white/5 px-5 py-8 text-center text-sm text-slate-300">
            Live platform statistics are temporarily unavailable.
          </p>
        )}
      </div>
    </section>
  );
}