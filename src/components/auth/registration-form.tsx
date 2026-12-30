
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
  Stethoscope,
  UserRound,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  registrationSchema,
  type RegistrationFormValues,
} from "@/lib/validations/registration.schema";

import {
  registerPatient,
  registerOperator,
  getCurrentSession,
} from "@/lib/auth.service";

import { getDashboardPath } from "@/lib/auth-routing";

// ========================================
// Types
// ========================================

type RegistrationRole = "patient" | "operator";

interface RegistrationFormProps {
  role: RegistrationRole;
}

// ========================================
// Component
// ========================================

export default function RegistrationForm({
  role,
}: RegistrationFormProps) {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // ======================================
  // React Hook Form
  // ======================================

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      image: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const isPatient = role === "patient";

  // ======================================
  // Registration Handler
  // ======================================

  const onSubmit = async (
    values: RegistrationFormValues
  ) => {
    try {
      const { confirmPassword, ...registrationData } =
        values;

      // Select the appropriate registration service
      const result = isPatient
        ? await registerPatient(registrationData)
        : await registerOperator(registrationData);

      if (result.error) {
        toast.error(
          result.error.message ||
            "Account registration failed."
        );
        return;
      }

      // Retrieve the newly created session
      const sessionResult = await getCurrentSession();

      if (
        sessionResult.error ||
        !sessionResult.data?.user
      ) {
        toast.success(
          "Account created successfully. Please sign in."
        );

        router.replace("/login");
        return;
      }

      const user = sessionResult.data.user;

      const userRole = (
        user as typeof user & { role?: unknown }
      ).role;

      const dashboardPath = getDashboardPath(userRole);

      if (!dashboardPath) {
        toast.error(
          "Your account role could not be verified."
        );

        router.replace("/login");
        return;
      }

      toast.success(
        isPatient
          ? "Patient account created successfully!"
          : "Doctor account created! Complete your professional verification next."
      );

      router.replace(dashboardPath);
      router.refresh();

    } catch (error) {
      console.error("Registration error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to create your account."
      );
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-sky-50 px-5 py-10">

      <div className="mx-auto flex min-h-[85vh] max-w-2xl flex-col justify-center">

        {/* Brand */}

        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="flex size-12 items-center justify-center rounded-2xl bg-teal-600 text-white">
            <HeartPulse className="size-7" />
          </div>

          <span className="text-3xl font-bold text-slate-900">
            Medi<span className="text-teal-600">Bridge</span>
          </span>
        </Link>

        <Card className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50">

          <CardContent className="space-y-7 p-7 sm:p-10">

            {/* Header */}

            <div className="space-y-3 text-center">

              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                {isPatient ? (
                  <UserRound className="size-7" />
                ) : (
                  <Stethoscope className="size-7" />
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {isPatient
                  ? "Create Patient Account"
                  : "Join as a Doctor"}
              </h1>

              <p className="text-sm leading-6 text-slate-500">
                {isPatient
                  ? "Create your account to discover specialists and book healthcare appointments."
                  : "Create your specialist account and start your professional verification process."}
              </p>
            </div>

            {/* Role Selection */}

            <div className="grid grid-cols-2 gap-3">

              <Link
                href="/register/patient"
                aria-current={isPatient ? "page" : undefined}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  isPatient
                    ? "border-teal-600 bg-teal-50 text-teal-700"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <UserRound className="size-4" />
                Patient
              </Link>

              <Link
                href="/register/operator"
                aria-current={!isPatient ? "page" : undefined}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  !isPatient
                    ? "border-teal-600 bg-teal-50 text-teal-700"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Stethoscope className="size-4" />
                Doctor
              </Link>

            </div>

            {/* Registration Form */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >

              {/* Full Name */}

              <div className="space-y-2">
                <Label htmlFor="name">
                  Full Name
                </Label>

                <Input
                  id="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  disabled={isSubmitting}
                  {...register("name")}
                  className="h-12 rounded-xl"
                />

                {errors.name && (
                  <p className="text-sm text-red-600" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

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
                  disabled={isSubmitting}
                  {...register("email")}
                  className="h-12 rounded-xl"
                />

                {errors.email && (
                  <p className="text-sm text-red-600" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Profile Image URL */}

              <div className="space-y-2">
                <Label htmlFor="image">
                  Profile Image URL
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    Optional
                  </span>
                </Label>

                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/profile.jpg"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.image)}
                  {...register("image")}
                  className="h-12 rounded-xl"
                />

                {errors.image && (
                  <p className="text-sm text-red-600" role="alert">
                    {errors.image.message}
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
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    {...register("password")}
                    className="h-12 rounded-xl pr-12"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-teal-700"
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

                <p className="text-xs leading-5 text-slate-500">
                  Minimum 6 characters, including at least one
                  uppercase and one lowercase letter.
                </p>
              </div>

              {/* Confirm Password */}

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                  Confirm Password
                </Label>

                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    {...register("confirmPassword")}
                    className="h-12 rounded-xl pr-12"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (previous) => !previous
                      )
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-teal-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-5" />
                    ) : (
                      <Eye className="size-5" />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="text-sm text-red-600" role="alert">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Verification Information */}

              {!isPatient && (
                <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-amber-700" />

                  <p className="text-sm leading-6 text-amber-800">
                    Doctor accounts require administrator
                    verification before accessing restricted
                    specialist features. You will submit your
                    professional credentials separately.
                  </p>
                </div>
              )}

              {/* Submit */}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-xl bg-teal-600 text-base font-semibold text-white hover:bg-teal-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-5 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  isPatient
                    ? "Create Patient Account"
                    : "Create Doctor Account"
                )}
              </Button>

            </form>

            {/* Login Link */}

            <p className="text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-teal-700 hover:text-teal-800"
              >
                Sign In
              </Link>
            </p>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="size-4" />
              Secure authentication powered by Better Auth
            </div>

          </CardContent>
        </Card>

      </div>
    </main>
  );
}
