"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const MOCK_EMAIL = "admin@example.com";
const MOCK_PASSWORD = "password123";

export async function login(prevState: any, formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set("session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });
    
    redirect("/dashboard");
  } else {
    // Return an error message to be displayed by useActionState
    return { error: "Invalid email or password" };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}
