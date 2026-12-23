"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  Camera,
  Loader2,
  UserRound,
  Mail,
  Phone,
  FileText,
  Save,
  ShieldCheck,
} from "lucide-react";

import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { getAccessToken } from "@/lib/auth.service";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

const ALLOWED_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface ProfileData {
  phone: string;
  bio: string;
}

export function ProfileSettingsForm() {
  const session = authClient.useSession();
  const user = session.data?.user;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [loadedProfileUserId, setLoadedProfileUserId] = useState<
    string | null
  >(null);
  const [isSaving, setIsSaving] = useState(false);

  const sessionNameRef = useRef("");

  useEffect(() => {
    sessionNameRef.current = user?.name ?? "";
  }, [user?.name]);

  // Load the authenticated user's profile once per signed-in user.
  useEffect(() => {
    const userId = user?.id;

    if (!userId) return;

    let cancelled = false;

    async function loadProfile(profileUserId: string) {
      try {
        const token = await getAccessToken();

        const response = await fetch(`${API_URL}/api/profile/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          cache: "no-store",
        });

        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.message ?? "Failed to load profile information.",
          );
        }

        if (!cancelled) {
          const profile = result.data as ProfileData;

          setName(sessionNameRef.current);
          setPhone(profile.phone ?? "");
          setBio(profile.bio ?? "");
        }
      } catch (error) {
        if (!cancelled) {
          setName(sessionNameRef.current);
          setPhone("");
          setBio("");

          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load profile.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoadedProfileUserId(profileUserId);
        }
      }
    }

    void loadProfile(userId);

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const isLoadingProfile =
    Boolean(user?.id) && loadedProfileUserId !== user?.id;

  // Release the temporary preview URL when it changes or the component unmounts.
  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Clear the input so selecting the same file again still fires onChange.
    event.target.value = "";

    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      toast.error("Please select a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("Avatar image must be smaller than 5 MB.");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user?.id) {
      toast.error("Please sign in to update your profile.");
      return;
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedBio = bio.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      toast.error("Name must contain 2 to 100 characters.");
      return;
    }

    setIsSaving(true);

    try {
      const token = await getAccessToken();

      // 1. Save application-specific profile information.
      const profileResponse = await fetch(`${API_URL}/api/profile/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify({
          phone: trimmedPhone,
          bio: trimmedBio,
        }),
      });

      const profileResult = await profileResponse.json().catch(() => null);

      if (!profileResponse.ok) {
        throw new Error(
          profileResult?.message ?? "Unable to update profile details.",
        );
      }

      // 2. Upload a new avatar only when the user selected one.
      let uploadedImageUrl: string | undefined;

      if (avatarFile) {
        const uploadForm = new FormData();
        uploadForm.append("avatar", avatarFile);

        const uploadResponse = await fetch(`${API_URL}/api/profile/avatar`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: uploadForm,
        });

        const uploadResult = await uploadResponse.json().catch(() => null);

        if (!uploadResponse.ok) {
          throw new Error(uploadResult?.message ?? "Avatar upload failed.");
        }

        if (typeof uploadResult?.data?.imageUrl !== "string") {
          throw new Error("Avatar upload returned an invalid image URL.");
        }

        uploadedImageUrl = uploadResult.data.imageUrl;
      }

      // 3. Update Better Auth user information.
      const authUpdateResult = await authClient.updateUser({
        name: trimmedName,
        ...(uploadedImageUrl ? { image: uploadedImageUrl } : {}),
      });

      if (authUpdateResult.error) {
        throw new Error(
          authUpdateResult.error.message ??
            "Unable to update account information.",
        );
      }

      setName(trimmedName);
      setPhone(trimmedPhone);
      setBio(trimmedBio);
      setAvatarFile(null);
      setAvatarPreview(uploadedImageUrl ?? null);

      toast.success("Your profile has been updated successfully.");
    } catch (error) {
      console.error("Profile update error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while updating your profile.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (session.isPending || isLoadingProfile) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <UserRound className="mx-auto size-12 text-slate-400" />

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Sign In Required
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Please sign in to manage your MediBridge profile.
        </p>

        <Link
          href="/login"
          className="mt-6 inline-flex rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const avatarSrc = avatarPreview || user.image || "";

  return (
    <form onSubmit={handleSaveProfile} className="space-y-8">
      {/* Avatar Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative size-28 shrink-0">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={`${user.name}'s profile avatar`}
                className="size-28 rounded-full border-4 border-teal-50 object-cover"
              />
            ) : (
              <div className="flex size-28 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <UserRound size={43} />
              </div>
            )}

            <label
              htmlFor="avatar"
              title="Change profile picture"
              className="absolute bottom-0 right-0 flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-teal-600 text-white shadow-md transition-colors hover:bg-teal-700"
            >
              <Camera size={18} />
            </label>

            <input
              id="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={handleAvatarChange}
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Profile Photo
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Upload a clear profile picture. Accepted formats:
              JPEG, PNG, and WebP. Maximum file size: 5 MB.
            </p>

            {avatarFile && (
              <p className="mt-2 text-xs font-medium text-teal-700">
                Selected: {avatarFile.name}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900">
            Personal Information
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Manage your account details and public profile information.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Full Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

              <input
                id="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

              <input
                id="email"
                type="email"
                readOnly
                value={user.email}
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-500 outline-none"
              />
            </div>

            <p className="mt-2 text-xs text-slate-500">
              Your login email is read-only here.
            </p>
          </div>

          {/* Phone */}
          <div className="sm:col-span-2">
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Phone Number
            </label>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

              <input
                id="phone"
                type="tel"
                maxLength={25}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Enter your phone number"
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="sm:col-span-2">
            <label
              htmlFor="bio"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Bio
            </label>

            <div className="relative">
              <FileText className="absolute left-3 top-4 size-4 text-slate-400" />

              <textarea
                id="bio"
                rows={5}
                maxLength={500}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                placeholder="Write a short introduction about yourself..."
                className="w-full resize-y rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <p className="mt-2 text-right text-xs text-slate-500">
              {bio.length}/500 characters
            </p>
          </div>
        </div>

        {/* Account Role */}
        <div className="mt-7 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
          <ShieldCheck className="size-5 shrink-0 text-teal-700" />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Account Role
            </p>

            <p className="mt-1 text-xs capitalize text-slate-500">
              {user.role ?? "Patient"}
            </p>
          </div>
        </div>

        {/* Save */}
        <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </section>
    </form>
  );
}
