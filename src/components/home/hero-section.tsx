
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { motion, useReducedMotion } from "motion/react";

import {
  Search,
  MapPin,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  CalendarDays,
  Video,
  ArrowRight,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

// ========================================
// Types
// ========================================

interface Department {
  _id: string;
  name: string;
  slug: string;
  description: string;
}

interface DepartmentResponse {
  success: boolean;

  data: {
    departments: Department[];
  };
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

// ========================================
// Hero Section Component
// ========================================

export default function HeroSection() {
  const router = useRouter();

  const shouldReduceMotion = useReducedMotion();

  const [departments, setDepartments] =
    useState<Department[]>([]);

  const [loadingDepartments, setLoadingDepartments] =
    useState(true);

  const [department, setDepartment] = useState("");

  const [city, setCity] = useState("");

  // ======================================
  // Fetch Departments from Backend
  // ======================================

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDepartments() {
      try {
        const response = await fetch(
          `${API_URL}/api/departments`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load medical departments."
          );
        }

        const result: DepartmentResponse =
          await response.json();

        if (!result.success) {
          throw new Error(
            "Department data could not be retrieved."
          );
        }

        setDepartments(result.data.departments);

      } catch (error) {
        if (controller.signal.aborted) return;

        console.error(
          "Department loading error:",
          error
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoadingDepartments(false);
        }
      }
    }

    void fetchDepartments();

    return () => {
      controller.abort();
    };
  }, []);

  // ======================================
  // Search Handler
  // ======================================

  const handleSearch = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const normalizedCity = city.trim();

    if (!department && !normalizedCity) {
      toast.error(
        "Select a specialty or enter a city."
      );

      return;
    }

    const params = new URLSearchParams();

    if (department) {
      params.set("department", department);
    }

    if (normalizedCity) {
      params.set("city", normalizedCity);
    }

    router.push(
      `/doctors?${params.toString()}`
    );
  };

  // ======================================
  // Animation Settings
  // ======================================

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        initial: {
          opacity: 0,
          y: 24,
        },
        animate: {
          opacity: 1,
          y: 0,
        },
      };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#effcf9] via-white to-[#edf6ff]">

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-teal-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-20 -z-10 size-[450px] rounded-full bg-sky-200/40 blur-3xl" />

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-10">

        {/* ==================================
            LEFT CONTENT
        ================================== */}

        <div className="space-y-8">

          {/* Trust Badge */}

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
              <ShieldCheck className="size-4 text-teal-600" />

              <span className="text-xs font-semibold tracking-wide text-teal-800 sm:text-sm">
                Healthcare You Can Trust
              </span>

              <CheckCircle2 className="size-4 text-teal-600" />
            </div>
          </motion.div>

          {/* Heading */}

          <motion.div
            {...fadeUp}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
            className="space-y-5"
          >
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">

              Your Health,

              <span className="block text-teal-600">
                Our Priority.
              </span>

              Connecting You to Better Care.

            </h1>

            <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover verified medical specialists, book
              consultations at your convenience, and manage
              your healthcare journey with MediBridge.
            </p>
          </motion.div>

          {/* Doctor Search */}

          <motion.div
            {...fadeUp}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <form
              onSubmit={handleSearch}
              className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60 sm:p-4"
            >

              <div className="grid gap-3 sm:grid-cols-2">

                {/* Department */}

                <div className="min-w-0 space-y-2 px-2 py-2">

                  <label
                    htmlFor="hero-department"
                    className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                  >
                    <Stethoscope className="size-4 text-teal-600" />
                    Medical Specialty
                  </label>

                  <select
                    id="hero-department"
                    value={department}
                    onChange={(event) =>
                      setDepartment(event.target.value)
                    }
                    disabled={loadingDepartments}
                    className="h-10 w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none disabled:opacity-60"
                  >

                    <option value="">
                      {loadingDepartments
                        ? "Loading specialties..."
                        : "Select a specialty"}
                    </option>

                    {departments.map((item) => (
                      <option
                        key={item._id}
                        value={item.slug}
                      >
                        {item.name}
                      </option>
                    ))}

                  </select>

                </div>

                {/* City */}

                <div className="min-w-0 space-y-2 border-t border-slate-100 px-2 py-2 sm:border-l sm:border-t-0 sm:pl-5">

                  <label
                    htmlFor="hero-city"
                    className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                  >
                    <MapPin className="size-4 text-teal-600" />
                    Location
                  </label>

                  <input
                    id="hero-city"
                    type="text"
                    value={city}
                    onChange={(event) =>
                      setCity(event.target.value)
                    }
                    placeholder="Enter your city"
                    maxLength={100}
                    className="h-10 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                </div>

              </div>

              {/* Search Button */}

              <Button
                type="submit"
                className="mt-2 h-12 w-full rounded-xl bg-teal-600 text-base font-semibold text-white hover:bg-teal-700"
              >
                <Search className="mr-2 size-5" />
                Find Specialists
                <ArrowRight className="ml-2 size-4" />
              </Button>

            </form>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Search by medical specialty, city, or both.
            </p>

          </motion.div>

          {/* Feature Highlights */}

          <motion.div
            {...fadeUp}
            transition={{
              duration: 0.6,
              delay: 0.3,
            }}
            className="flex flex-wrap gap-x-6 gap-y-3 pt-1"
          >

            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <ShieldCheck className="size-4 text-teal-600" />
              Verified Specialists
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <CalendarDays className="size-4 text-teal-600" />
              Easy Booking
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Video className="size-4 text-teal-600" />
              Online Consultation
            </div>

          </motion.div>

        </div>

        {/* ==================================
            RIGHT VISUAL
        ================================== */}

        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.94,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="relative mx-auto w-full max-w-lg"
        >

          {/* Background Shape */}

          <div className="absolute inset-5 rounded-[3rem] bg-gradient-to-br from-teal-100 to-sky-100 rotate-3" />

          {/* Main Visual Card */}

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-6 shadow-2xl shadow-teal-900/10 sm:p-8">

            {/* Decorative Icon */}

            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-teal-50" />

            <div className="relative space-y-7">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                    MediBridge Care
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    Find Your Specialist
                  </h2>
                </div>

                <div className="flex size-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                  <HeartPulse className="size-7" />
                </div>
              </div>

              {/* Doctor Card */}

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">

                <div className="flex items-center gap-4">

                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                    <Stethoscope className="size-9" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-medium text-teal-700">
                      <ShieldCheck className="size-3" />
                      Verified specialist
                    </div>

                    <h3 className="mt-1 font-bold text-slate-900">
                      Qualified Doctors
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Professional medical care
                    </p>
                  </div>

                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <div className="rounded-xl bg-white p-3">
                    <CalendarDays className="size-5 text-teal-600" />

                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      Flexible Schedule
                    </p>

                    <p className="mt-1 text-[11px] text-slate-500">
                      Choose available slots
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3">
                    <Video className="size-5 text-teal-600" />

                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      Online or In-Person
                    </p>

                    <p className="mt-1 text-[11px] text-slate-500">
                      Convenient consultation
                    </p>
                  </div>

                </div>

              </div>

              {/* Bottom Card */}

              <div className="flex items-center gap-3 rounded-2xl bg-teal-600 p-4 text-white">

                <div className="flex size-10 items-center justify-center rounded-xl bg-white/15">
                  <HeartPulse className="size-6" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Your Care, Connected.
                  </p>

                  <p className="mt-1 text-xs text-teal-50">
                    One platform for better healthcare.
                  </p>
                </div>

                <ArrowRight className="ml-auto size-5" />

              </div>

            </div>
          </div>

          {/* Floating Decoration */}

          {!shouldReduceMotion && (
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-5 top-1/3 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-green-50">
                  <ShieldCheck className="size-6 text-green-600" />
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Trusted Care
                  </p>

                  <p className="text-[10px] text-slate-500">
                    Verified professionals
                  </p>
                </div>
              </div>
            </motion.div>
          )}

        </motion.div>

      </div>

    </section>
  );
}
