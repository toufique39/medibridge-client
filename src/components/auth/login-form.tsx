
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Eye,
  EyeOff,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth.schema";

import {
  loginWithEmail,
  loginWithGoogle,
  getCurrentSession,
} from "@/lib/auth.service";

import { getDashboardPath } from "@/lib/auth-routing";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  // ========================================
  // Email & Password Login
  // ========================================

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const result = await loginWithEmail(values);

      if (result.error) {
        toast.error(
          result.error.message || "Unable to sign in."
        );
        return;
      }

      // Retrieve the newly created session
      const sessionResult = await getCurrentSession();

      if (sessionResult.error || !sessionResult.data?.user) {
        toast.error("Login succeeded, but session retrieval failed.");
        return;
      }

      const user = sessionResult.data.user;

      const role = (
        user as typeof user & { role?: unknown }
      ).role;

      const dashboardPath = getDashboardPath(role);

      if (!dashboardPath) {
        toast.error("Your account has an unsupported role.");
        return;
      }

      toast.success(`Welcome back, ${user.name}!`);

      router.replace(dashboardPath);
      router.refresh();

    } catch (error) {
      console.error("Login error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  // ========================================
  // Google Login
  // ========================================

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);

      const result = await loginWithGoogle();

      if (result.error) {
        toast.error(
          result.error.message || "Google sign-in failed."
        );

        setGoogleLoading(false);
      }

      // On successful social login,
      // Better Auth redirects to /auth/callback.

    } catch (error) {
      console.error("Google login error:", error);

      toast.error("Unable to connect with Google.");

      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-sky-50">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:px-10">

        {/* ==================================
            LEFT BRANDING SECTION
        ================================== */}

        <section className="hidden space-y-10 lg:block">

          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
              <HeartPulse className="size-7" />
            </div>

            <span className="text-3xl font-bold tracking-tight text-slate-900">
              Medi<span className="text-teal-600">Bridge</span>
            </span>
          </Link>

          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-medium text-teal-700">
              <ShieldCheck className="size-4" />
              Trusted Digital Healthcare Platform
            </span>

            <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-900 xl:text-6xl">
              Healthcare,
              <span className="block text-teal-600">
                connected to you.
              </span>
            </h1>

            <p className="max-w-lg text-lg leading-8 text-slate-600">
              Discover trusted medical specialists, manage
              appointments and access personalized healthcare
              services from one platform.
            </p>
          </div>

          <div className="grid max-w-lg gap-4 sm:grid-cols-2">

            <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
              <Stethoscope className="mb-3 size-7 text-teal-600" />

              <h3 className="font-semibold text-slate-900">
                Verified Specialists
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Connect with qualified healthcare professionals.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
              <ShieldCheck className="mb-3 size-7 text-teal-600" />

              <h3 className="font-semibold text-slate-900">
                Secure Access
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Manage your healthcare information securely.
              </p>
            </div>

          </div>

          <p className="text-sm text-slate-500">
            Your healthcare journey starts with MediBridge.
          </p>
        </section>

        {/* ==================================
            RIGHT LOGIN SECTION
        ================================== */}

        <section className="mx-auto w-full max-w-md">

          {/* Mobile Branding */}

          <Link
            href="/"
            className="mb-8 flex items-center justify-center gap-2 lg:hidden"
          >
            <HeartPulse className="size-8 text-teal-600" />

            <span className="text-2xl font-bold text-slate-900">
              Medi<span className="text-teal-600">Bridge</span>
            </span>
          </Link>

          <Card className="rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">

            <CardContent className="space-y-7 p-7 sm:p-9">

              <div className="space-y-2 text-center">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-teal-50">
                  <HeartPulse className="size-8 text-teal-600" />
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  Welcome Back
                </h2>

                <p className="text-sm text-slate-500">
                  Sign in to continue to your MediBridge account.
                </p>
              </div>

              {/* Login Form */}

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >

                {/* Email */}

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email Address
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    disabled={isSubmitting || googleLoading}
                    {...register("email")}
                    className="h-12 rounded-xl"
                  />

                  {errors.email && (
                    <p className="text-sm text-red-600" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}

                <div className="space-y-2">
                  <Label htmlFor="password">
                    Password
                  </Label>

                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      aria-invalid={Boolean(errors.password)}
                      disabled={isSubmitting || googleLoading}
                      {...register("password")}
                      className="h-12 rounded-xl pr-12"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-teal-700"
                    >
                      {showPassword ? (
                        <EyeOff className="size-5" />
                      ) : (
                        <Eye className="size-5" />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="text-sm text-red-600" role="alert">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me */}

                <div className="flex items-center justify-between">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      {...register("rememberMe")}
                      disabled={isSubmitting || googleLoading}
                      className="size-4 accent-teal-600"
                    />

                    Remember me
                  </label>
                </div>

                {/* Submit */}

                <Button
                  type="submit"
                  disabled={isSubmitting || googleLoading}
                  className="h-12 w-full rounded-xl bg-teal-600 text-base font-semibold text-white hover:bg-teal-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 size-5 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>

              </form>

              {/* Divider */}

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google Login */}

              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting || googleLoading}
                onClick={handleGoogleLogin}
                className="h-12 w-full rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              >
                {googleLoading ? (
                  <Loader2 className="mr-2 size-5 animate-spin" />
                ) : (
                  <span className="mr-2 text-lg font-bold text-blue-600">
                    G
                  </span>
                )}

                Continue with Google
              </Button>

              {/* Registration Link */}

              <p className="text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <Link
                  href="/register/patient"
                  className="font-semibold text-teal-700 hover:text-teal-800"
                >
                  Create Account
                </Link>
              </p>

              {/* Footer */}

              <p className="text-center text-xs leading-5 text-slate-400">
                By signing in, you agree to use MediBridge
                responsibly for your healthcare services.
              </p>

            </CardContent>
          </Card>

        </section>
      </div>
    </main>
  );
}
