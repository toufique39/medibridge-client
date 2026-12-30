
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  HeartPulse,
  LayoutDashboard,
  CalendarDays,
  UserRound,
  LogOut,
  Menu,
  X,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-routing";

// ========================================
// Types & Navigation
// ========================================

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
  {
  label: "About Us",
  href: "/about",
},
{
  label: "Contact",
  href: "/contact",
},
{
  label: "Profile Settings",
  href: "/profile"
}

];

type UserRole = "patient" | "operator" | "admin";

interface NavbarUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: UserRole;
}

// ========================================
// Helper Functions
// ========================================

function getRoleLabel(role?: UserRole): string {
  switch (role) {
    case "patient":
      return "Patient";
    case "operator":
      return "Doctor";
    case "admin":
      return "Administrator";
    default:
      return "User";
  }
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getActivityPath(role?: UserRole): string {
  if (role === "operator") {
    return "/dashboard/operator/appointments";
  }

  if (role === "patient") {
    return "/dashboard/patient/appointments";
  }

  return "/dashboard/admin";
}

// ========================================
// Navbar Component
// ========================================

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const user = session?.user as
    | NavbarUser
    | undefined;

  // Hide the public navbar on authentication pages.
  const isAuthPage =
    pathname === "/login" ||
    pathname.startsWith("/register/") ||
    pathname === "/auth/callback";

  // ======================================
  // Logout
  // ======================================

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const result = await authClient.signOut();

      if (result.error) {
        toast.error(
          result.error.message || "Unable to sign out."
        );
        return;
      }

      setMobileOpen(false);

      toast.success("You have been signed out.");

      router.replace("/login");
      router.refresh();

    } catch (error) {
      console.error("Logout failed:", error);

      toast.error("Something went wrong while signing out.");

    } finally {
      setLoggingOut(false);
    }
  };

  if (isAuthPage) {
    return null;
  }

  const dashboardPath = getDashboardPath(user?.role);

  // ======================================
  // Account Menu
  // ======================================

  const accountMenu = user ? (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className="flex h-auto items-center gap-2 rounded-full px-2 py-1.5 hover:bg-slate-100"
            aria-label="Open account menu"
          />
        }
      >
        <Avatar size="default">
          <AvatarImage
            src={user.image || undefined}
            alt={user.name}
          />
          <AvatarFallback className="bg-teal-100 font-semibold text-teal-700">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>

        <span className="hidden max-w-32 text-left sm:block">
          <span className="block truncate text-sm font-semibold text-slate-800">
            {user.name}
          </span>

          <span className="block text-xs text-teal-700">
            {getRoleLabel(user.role)}
          </span>
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64"
      >
        <DropdownMenuGroup>
        <DropdownMenuLabel>
          <div className="flex flex-col gap-1">
            <span className="truncate font-semibold">
              {user.name}
            </span>

            <span className="truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>

            <span className="mt-1 w-fit rounded-full bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700">
              {getRoleLabel(user.role)}
            </span>
          </div>
        </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            disabled={!dashboardPath}
            onClick={() => {
              if (dashboardPath) {
                router.push(dashboardPath);
              }
            }}
          >
            <LayoutDashboard className="mr-2 size-4" />
            Dashboard
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(getActivityPath(user.role))
            }
          >
            <CalendarDays className="mr-2 size-4" />

            {user.role === "operator"
              ? "Schedule Queue"
              : user.role === "admin"
                ? "Appointments"
                : "My Appointments"}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => router.push("/profile")}
          >
            <UserRound className="mr-2 size-4" />
            Profile Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          disabled={loggingOut}
          onClick={() => void handleLogout()}
          className="text-red-600 focus:text-red-600"
        >
          {loggingOut ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <LogOut className="mr-2 size-4" />
          )}

          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;

  // ======================================
  // Render Navbar
  // ======================================

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <HeartPulse className="size-6" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Medi<span className="text-teal-600">Bridge</span>
          </span>
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-5 xl:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Authentication */}

        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <Loader2 className="size-5 animate-spin text-teal-600" />
          ) : user ? (
            accountMenu
          ) : (
            <>
              <Button
                variant="ghost"
                className="rounded-full"
                render={<Link href="/login">Login</Link>}
              />

              <Button
                className="rounded-full bg-teal-600 px-5 text-white hover:bg-teal-700"
                render={<Link href="/register/patient">Register</Link>}
              />
            </>
          )}
        </div>

        {/* Mobile Menu Button */}

        <div className="flex items-center gap-2 md:hidden">

          {!isPending && user && (
            accountMenu
          )}

          <Button
            variant="ghost"
            size="icon"
            aria-label={
              mobileOpen ? "Close menu" : "Open menu"
            }
            onClick={() =>
              setMobileOpen((previous) => !previous)
            }
          >
            {mobileOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>

        </div>
      </div>

      {/* Mobile Navigation */}

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">

          <nav className="flex flex-col gap-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {!isPending && !user && (
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">

              <Button
              
                variant="outline"
                className="rounded-full"
              >
                <Link href="/login">
                  Login
                </Link>
              </Button>

              <Button
                
                className="rounded-full bg-teal-600 hover:bg-teal-700"
              >
                <Link href="/register/patient">
                  Register
                </Link>
              </Button>

            </div>
          )}
        </div>
      )}

    </header>
  );
}
