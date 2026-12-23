import type { Metadata } from "next";
import Link from "next/link";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldAlert,
  MessageCircle,
  ArrowRight,
  Headset,
} from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us | MediBridge",
  description:
    "Contact MediBridge for platform support, questions, and assistance.",
};

function getValidMapUrl(value?: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    const allowedHosts = [
      "www.google.com",
      "maps.google.com",
      "www.openstreetmap.org",
    ];

    if (
      url.protocol !== "https:" ||
      !allowedHosts.includes(url.hostname)
    ) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export default function ContactPage() {
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ?? "";

  const supportPhone =
    process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() ?? "";

  const phoneHref = supportPhone.replace(/[^\d+]/g, "");

  const mapUrl = getValidMapUrl(
    process.env.NEXT_PUBLIC_CONTACT_MAP_EMBED_URL,
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-300">
              <MessageCircle size={17} />
              Contact MediBridge
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              How Can We
              <span className="text-teal-400"> Help You?</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Have a question about MediBridge or need help with
              your account and appointments? Send us a message
              through our support form.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Get in Touch
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Contact Information
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Reach out to our support team using the available
              contact channels.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Mail size={24} />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                Email Support
              </h3>

              {supportEmail ? (
                <a
                  href={`mailto:${supportEmail}`}
                  className="mt-2 block break-all text-sm text-teal-700 hover:underline"
                >
                  {supportEmail}
                </a>
              ) : (
                <p className="mt-2 text-sm text-slate-500">
                  Support email will be published soon.
                </p>
              )}
            </article>

            <article className="rounded-2xl border border-slate-200 p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Phone size={24} />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                Phone Support
              </h3>

              {supportPhone ? (
                <a
                  href={`tel:${phoneHref}`}
                  className="mt-2 block text-sm text-teal-700 hover:underline"
                >
                  {supportPhone}
                </a>
              ) : (
                <p className="mt-2 text-sm text-slate-500">
                  Support phone number will be published soon.
                </p>
              )}
            </article>

            <article className="rounded-2xl border border-slate-200 p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Clock size={24} />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                Support Availability
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Contact us through the support form. Our support
                availability details will be published here.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Support Ticket
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Send Us a Message
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Complete the form and submit your support request.
              Your message will be saved securely in the
              MediBridge support ticket system.
            </p>

            <div className="mt-9 rounded-2xl border border-teal-100 bg-teal-50 p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white text-teal-700">
                <Headset size={25} />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                Need Platform Assistance?
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                For account, profile, specialist discovery,
                appointment, or payment-related questions,
                submit a support request with a clear description.
              </p>

              <Link
                href="/doctors"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Explore Specialists
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <h3 className="mb-7 text-xl font-bold text-slate-900">
              Contact Form
            </h3>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Emergency Information */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-7 sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                  <ShieldAlert size={27} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-red-900">
                    Emergency Assistance
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-7 text-red-800">
                    For urgent police, fire service, or ambulance
                    assistance in Bangladesh, contact the
                    National Emergency Service. Do not use the
                    MediBridge contact form for emergencies.
                  </p>
                </div>
              </div>

              <a
                href="tel:999"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-red-800"
              >
                <Phone size={19} />
                Call 999
              </a>
            </div>

            <p className="mt-5 border-t border-red-200 pt-4 text-xs leading-6 text-red-800">
              999 is Bangladeshs National Emergency Service,
              not a MediBridge support line. See the{" "}
              <a
                href="https://www.police.gov.bd/en/hot_line_number"
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline"
              >
                Bangladesh Police official hotline directory
              </a>.
            </p>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Find Our Location
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Our Location
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Our official contact location will be displayed
              here once it has been configured.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {mapUrl ? (
              <iframe
                src={mapUrl}
                title="MediBridge contact location map"
                width="100%"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
                allowFullScreen
              />
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <MapPin size={32} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  Location Map Coming Soon
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-7 text-slate-600">
                  An interactive map will appear after the
                  official MediBridge office or approved
                  clinic location has been configured.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-teal-700 p-8 text-white sm:flex-row sm:p-12">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Looking for a Medical Specialist?
            </h2>

            <p className="mt-3 text-sm leading-7 text-teal-50">
              Explore available specialists and consultation options.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50"
          >
            Find Specialists
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}