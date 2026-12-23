import Link from "next/link";
import { ArrowUpRight, HeartPulse, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { CopyrightYear } from "@/components/layout/copyright-year";

function getSafeExternalUrl(value?: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

const navigationLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Find Specialists", href: "/doctors" },
      { label: "How It Works", href: "/#how-it-works" },
    ],
  },
  {
    title: "MediBridge",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { label: "Patient Registration", href: "/register/patient" },
      { label: "Doctor Registration", href: "/register/operator" },
      { label: "Login", href: "/login" },
    ],
  },
];

export function Footer() {
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ?? "";

  const safeSupportEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail)
      ? supportEmail
      : "";

  const socialLinks = [
    {
      label: "X",
      href: getSafeExternalUrl(process.env.NEXT_PUBLIC_SOCIAL_X_URL),
      icon: FaXTwitter,
    },
    {
      label: "Facebook",
      href: getSafeExternalUrl(
        process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL,
      ),
      icon: FaFacebookF,
    },
    {
      label: "Instagram",
      href: getSafeExternalUrl(
        process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL,
      ),
      icon: FaInstagram,
    },
    {
      label: "LinkedIn",
      href: getSafeExternalUrl(
        process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL,
      ),
      icon: FaLinkedinIn,
    },
  ];

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="MediBridge Home"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-teal-600 text-white">
                <HeartPulse size={27} />
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Medi<span className="text-teal-400">Bridge</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Connecting patients with medical specialists and
              participating medical centers through an organized
              digital healthcare platform.
            </p>

            {/* Social Links */}
            <div className="mt-7">
              <p className="mb-4 text-sm font-semibold text-slate-200">
                Follow MediBridge
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  const content = <Icon size={19} aria-hidden="true" />;

                  return social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`MediBridge on ${social.label}`}
                      className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-teal-500 hover:bg-teal-600 hover:text-white"
                    >
                      {content}
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      aria-label={`${social.label} profile coming soon`}
                      title={`${social.label} profile coming soon`}
                      className="flex size-10 cursor-not-allowed items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-500"
                    >
                      {content}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navigation */}
          {navigationLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {group.title}
              </h3>

              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact and Disclaimer */}
        <div className="grid gap-10 border-b border-white/10 py-10 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>

            {safeSupportEmail ? (
              <a
                href={`mailto:${safeSupportEmail}`}
                className="mt-5 flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-teal-400"
              >
                <Mail size={17} className="shrink-0 text-teal-400" />
                <span className="break-all">{safeSupportEmail}</span>
              </a>
            ) : (
              <p className="mt-5 flex items-center gap-3 text-sm text-slate-500">
                <Mail size={17} className="shrink-0" />
                Support email coming soon
              </p>
            )}

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-teal-300"
            >
              Contact Support
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Healthcare Disclaimer
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              MediBridge provides digital healthcare discovery,
              appointment management, and AI-assisted health
              information. AI-generated guidance is not a medical
              diagnosis and does not replace advice, diagnosis,
              or treatment from a qualified healthcare professional.
              In an emergency, contact your local emergency service.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-slate-500">
            © <CopyrightYear /> MediBridge. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-xs font-medium text-slate-400 transition-colors hover:text-teal-400"
          >
            Built for better healthcare access
          </Link>
        </div>
      </div>
    </footer>
  );
}