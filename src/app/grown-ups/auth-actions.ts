"use server";

import {
  clearAdminSession,
  createAdminSession,
  passwordMatches,
} from "@/lib/admin-auth";
import { redirect } from "next/navigation";

export type LoginState = {
  status: "idle" | "error";
  message: string;
};

export async function loginAdminAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

  if (!password) {
    return { status: "error", message: "Enter the grown-ups' password." };
  }

  if (!passwordMatches(password)) {
    // Keep the error deliberately generic.
    return { status: "error", message: "That password isn't right." };
  }

  await createAdminSession();
  redirect("/grown-ups");
}

export async function logoutAdminAction() {
  await clearAdminSession();
  redirect("/grown-ups/login");
}
