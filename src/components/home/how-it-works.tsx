import Link from "next/link";
import {
  Search,
  CalendarCheck,
  CreditCard,
  Video,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find Your Doctor",
    description:
      "Explore verified medical specialists by department, location, or consultation fee.",
    icon: Search,
  },
  {
    number: "02",
    title: "Pick Your Slot",
    description:
      "Choose an available consultation time that works best for your schedule.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Instant Payment",
    description:
      "Complete your appointment payment through the integrated payment gateway.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Get Consultation",
    description:
      "Attend your scheduled in-person or online consultation with your specialist.",
    icon: Video,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Simple Process
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare Access in Four Simple Steps
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            MediBridge makes it easier to discover specialists and manage your
            healthcare appointments.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="text-3xl font-bold text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Find a Specialist
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}