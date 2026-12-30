import { connection } from "next/server";
import { FeaturedDoctorsSection } from "@/components/home/featured-doctors-section";
import { DepartmentsSection } from "@/components/home/departments-section";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { TrustMetricsSection } from "@/components/home/trust-metrics";
import { TestimonialsSection } from "@/components/home/testimonials-section";

import {
  getPublicDepartments,
  getFeaturedDoctors,
  getPublicPlatformStats,
  getPublicTestimonials,
} from "@/lib/public-data";
import HeroSection from "@/components/home/hero-section";

export default async function HomePage() {
    await connection();
  const [
    departments,
    featuredDoctors,
    stats,
    testimonials,
  ] = await Promise.all([
    getPublicDepartments(),
    getFeaturedDoctors(),
    getPublicPlatformStats(),
    getPublicTestimonials(),
  ]);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Medical Specialists */}
      <FeaturedDoctorsSection doctors={featuredDoctors} />

      {/* Browse by Department */}
      <DepartmentsSection departments={departments} />

      {/* How MediBridge Works */}
      <HowItWorksSection />

      {/* Live Platform Statistics */}
      <TrustMetricsSection stats={stats} />

      {/* Patient Testimonials */}
      <TestimonialsSection testimonials={testimonials} />
    </main>
  );
}