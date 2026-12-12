"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { ensureMongo } from "@/lib/mongodb";
import { WORKSPACE_EMAIL } from "@/lib/workspace-account";

// Wrong passwords allowed per address before a pause, and how long that pause lasts.
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
const fails = globalThis._ytPlanSignInFails || (globalThis._ytPlanSignInFails = new Map());

const isWrongPassword = (err) => err?.statusCode === 401 || err?.body?.code === "INVALID_EMAIL_OR_PASSWORD";

function clientIp(h) {
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
}

/**
 * Sign in to the shared account with just its password. The session cookie is
 * set by Better Auth (through its nextCookies plugin) and lasts a year.
 */
export async function signInWithPassword(password) {
  const h = await headers();
  const ip = clientIp(h);
  const now = Date.now();
  const entry = fails.get(ip);
  if (entry && entry.count >= MAX_FAILS && now - entry.since < LOCK_MS) {
    const minutes = Math.ceil((LOCK_MS - (now - entry.since)) / 60000);
    return { error: `Too many wrong tries. Try again in ${minutes} min.` };
  }
  if (typeof password !== "string" || !password) return { error: "Enter the password." };

  try {
    await ensureMongo();
  } catch (err) {
    console.error("Database connection failed:", err);
    return { error: `Can't reach the database (${err?.message || "connection failed"}). Check MongoDB Atlas Network Access and MONGODB_URI.` };
  }

  const attempt = async (pw) => {
    await auth.api.signInEmail({ body: { email: WORKSPACE_EMAIL, password: pw, rememberMe: true }, headers: h });
  };
  try {
    try {
      await attempt(password);
    } catch (err) {
      // a space picked up at either end (phone keyboards, copy and paste) shouldn't lock anyone out
      const trimmed = password.trim();
      if (!isWrongPassword(err) || trimmed === password || !trimmed) throw err;
      await attempt(trimmed);
    }
    fails.delete(ip);
    return { ok: true };
  } catch (err) {
    if (!isWrongPassword(err)) {
      console.error("Sign-in failed:", err);
      return { error: `Couldn't sign in (${err?.body?.message || err?.message || "server error"}).` };
    }
    // Better Auth answers "wrong password" when the account itself is missing too, so check
    const ctx = await auth.$context;
    if (!(await ctx.internalAdapter.findUserByEmail(WORKSPACE_EMAIL))) {
      return { error: "No team password is set on this server yet. Run scripts/set-password.mjs here first." };
    }
    const next = entry && now - entry.since < LOCK_MS ? { count: entry.count + 1, since: entry.since } : { count: 1, since: now };
    fails.set(ip, next);
    return { error: "Wrong password." };
  }
}
