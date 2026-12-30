
import { authClient } from "./auth-client";

// ========================================
// Types
// ========================================

export type RegistrationRole =
  | "patient"
  | "operator";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  image?: string;
}

export interface LoginInput {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// ========================================
// 1. Patient Registration
// ========================================

export async function registerPatient(
  input: RegisterInput
) {
  return authClient.signUp.email({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    requestedRole: "patient",

    ...(input.image?.trim()
      ? { image: input.image.trim() }
      : {}),
  });
}


// ========================================
// 2. Operator Registration
// ========================================

export async function registerOperator(
  input: RegisterInput
) {
  return authClient.signUp.email({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    requestedRole: "operator",

    ...(input.image?.trim()
      ? { image: input.image.trim() }
      : {}),
  });
}

// ========================================
// 3. Email & Password Login
// ========================================

export async function loginWithEmail(
  input: LoginInput
) {
  return authClient.signIn.email({
    email: input.email.trim().toLowerCase(),
    password: input.password,
    rememberMe: input.rememberMe ?? true,
  });
}

// ========================================
// 4. Google OAuth Login
// ========================================

export async function loginWithGoogle() {
  return authClient.signIn.social({
    provider: "google",
    callbackURL: "/auth/callback",
    errorCallbackURL: "/login",
  });
}

// ========================================
// 5. Logout
// ========================================

export async function logout() {
  return authClient.signOut();
}

// ========================================
// 6. Get Current Session
// ========================================

export async function getCurrentSession() {
  return authClient.getSession();
}

// ========================================
// 7. Get JWT Access Token
// ========================================

export async function getAccessToken(): Promise<string> {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error(
      error?.message || "Unable to obtain access token."
    );
  }

  return data.token;
}
