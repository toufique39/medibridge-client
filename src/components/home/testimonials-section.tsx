"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquareQuote,
  Star,
} from "lucide-react";

import type { PublicTestimonial } from "@/types/public";

interface TestimonialsSectionProps {
  testimonials: PublicTestimonial[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const hasTestimonials = testimonials.length > 0;
  const activeTestimonial = testimonials[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Patient Feedback
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Experiences That Matter
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Discover feedback shared by patients after their completed
            consultations through MediBridge.
          </p>
        </div>

        {hasTestimonials ? (
          <div
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12"
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient testimonials"
          >
            <div
              key={activeTestimonial.id}
              aria-live="polite"
              className="text-center"
            >
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <MessageSquareQuote size={28} />
              </div>

              <div
                className="mt-7 flex justify-center gap-1"
                aria-label={`${activeTestimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={20}
                    className={
                      index < activeTestimonial.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-200"
                    }
                  />
                ))}
              </div>

              <blockquote className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-700 sm:text-xl">
                “{activeTestimonial.comment}”
              </blockquote>

              <div className="mt-8">
                <p className="font-semibold text-slate-900">
                  Verified Patient
                </p>

                <p className="mt-1 text-sm text-teal-700">
                  Completed Consultation
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {new Intl.DateTimeFormat("en-BD", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }).format(new Date(activeTestimonial.createdAt))}
                </p>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
              <p className="text-sm text-slate-500">
                {activeIndex + 1} of {testimonials.length}
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous testimonial"
                  className="flex size-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next testimonial"
                  className="flex size-11 items-center justify-center rounded-full bg-teal-600 text-white transition-colors hover:bg-teal-700"
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <MessageSquareQuote size={27} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-slate-900">
              Patient Feedback Coming Soon
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
              Patient experiences will appear here after completed
              consultations and publication approval.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}