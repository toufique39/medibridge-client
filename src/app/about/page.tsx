import { connection } from "next/server";
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  HeartHandshake,
  Target,
  Eye,
  ShieldCheck,
  UserCheck,
  CalendarCheck,
  LockKeyhole,
  BrainCircuit,
  Stethoscope,
  ClipboardCheck,
  Users,
} from "lucide-react";

import { PartnerClinicsSection } from "@/components/about/partner-clinics";
import { getPublicClinics } from "@/lib/public-data";

export const metadata: Metadata = {

  title: "About MediBridge | Our Mission & Vision",
  description:
    "Learn about MediBridge, our healthcare mission, clinical standards, and medical center network.",
};

const clinicalStandards = [
  {
    icon: UserCheck,
    title: "Doctor Credential Review",
    description:
      "Medical specialist profiles go through a credential review process before receiving verified status on MediBridge.",
  },
  {
    icon: CalendarCheck,
    title: "Transparent Appointment Process",
    description:
      "Patients can explore available consultation slots, review consultation fees, and understand appointment status.",
  },
  {
    icon: LockKeyhole,
    title: "Role-Based Information Access",
    description:
      "Platform access is organized around patient, operator, and administrator roles to help protect account information.",
  },
  {
    icon: BrainCircuit,
    title: "Responsible AI Assistance",
    description:
      "AI guidance is designed to support initial health information and department discovery, not replace professional medical advice.",
  },
];

const advisoryAreas = [
  {
    title: "Clinical Quality Guidance",
    description:
      "Guidance on how specialist information and clinical service details should be presented.",
  },
  {
    title: "Patient-Centered Care",
    description:
      "Recommendations focused on clearer communication and a better patient experience.",
  },
  {
    title: "Healthcare Information",
    description:
      "Review of health-related platform content and responsible use of AI-assisted guidance.",
  },
];

export default async function AboutPage() {
  await connection();
  const clinics = await getPublicClinics();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 size-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-300">
              <HeartHandshake size={17} />
              About MediBridge
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Connecting People with
              <span className="text-teal-400"> Better Healthcare Access</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              MediBridge is a digital healthcare platform designed to
              connect patients with verified medical specialists and
              participating medical centers through a more organized
              consultation and appointment experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                Find Specialists
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Who We Are
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A More Connected Healthcare Experience
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Finding the right medical specialist, understanding
              consultation availability, and managing appointments can
              involve several disconnected steps.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              MediBridge aims to bring these steps into one organized
              digital experience. Patients can discover specialists,
              review consultation options, book appointments, and keep
              track of their healthcare interactions.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Medical specialists and clinic providers can manage
              professional profiles and consultation schedules, while
              administrators oversee platform verification and operations.
            </p>
          </div>

          <div className="rounded-3xl border border-teal-100 bg-teal-50 p-8 sm:p-10">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-teal-600 text-white">
              <Stethoscope size={32} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-900">
              Healthcare, Organized Around People
            </h3>

            <p className="mt-4 leading-7 text-slate-700">
              Our platform is being built around accessible specialist
              discovery, organized scheduling, transparent consultation
              information, and responsible digital healthcare support.
            </p>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Our Purpose
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Vision and Mission
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Building a more accessible and organized connection
              between patients and healthcare professionals.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Eye size={29} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                To contribute to a healthcare ecosystem where discovering
                qualified medical specialists and accessing consultation
                services becomes more convenient, transparent, and
                accessible through digital technology.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                <Target size={29} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                To provide a structured digital platform for specialist
                discovery, appointment scheduling, consultation payments,
                professional management, and responsible AI-assisted
                healthcare guidance.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Clinical Standards */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Our Principles
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Core Clinical Standards
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              The platform is designed around responsible specialist
              verification, clear appointment information, and
              patient-focused digital services.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {clinicalStandards.map((standard) => {
              const Icon = standard.icon;

              return (
                <article
                  key={standard.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-md"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {standard.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {standard.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <ShieldCheck className="mt-1 size-6 shrink-0 text-amber-700" />

            <p className="text-sm leading-7 text-amber-900">
              MediBridge is a healthcare access and appointment platform.
              Its AI-assisted information does not provide a medical
              diagnosis and does not replace consultation with a
              qualified healthcare professional.
            </p>
          </div>
        </div>
      </section>

      {/* Healthcare Advisory Team */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Clinical Guidance
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Healthcare Advisory Team
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Clinical guidance is an important part of building a
              responsible digital healthcare experience. MediBridge
              intends to develop an advisory framework focused on
              clinical information quality and patient-centered services.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {advisoryAreas.map((area) => (
              <article
                key={area.title}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <ClipboardCheck size={25} />
                </div>

                <h3 className="mt-5 font-semibold text-slate-900">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {area.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center">
            <Users className="mx-auto size-9 text-slate-400" />

            <h3 className="mt-4 font-semibold text-slate-900">
              Advisory Member Profiles
            </h3>

            <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-600">
              Individual advisory member profiles will be listed after
              their appointments, professional credentials, and
              affiliations have been confirmed. No unverified names
              or credentials are displayed.
            </p>
          </div>
        </div>
      </section>

      {/* Medical Centers */}
      <PartnerClinicsSection clinics={clinics} />

      {/* Closing CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-teal-700 px-7 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Take the Next Step Toward Better Healthcare Access
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-teal-50">
            Explore medical specialists and discover consultation
            options available through MediBridge.
          </p>

          <Link
            href="/doctors"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50"
          >
            Explore Specialists
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}