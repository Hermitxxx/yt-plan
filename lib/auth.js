// Better Auth: email and password sign-in for the team, stored in the app's MongoDB.
// Public sign-up is off. Accounts are made with scripts/create-user.mjs.
// MongoDB needs no schema step: Better Auth creates its user, session, account
// and verification collections in the same database on first use.
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getMongoClient } from "@/lib/mongodb";

const uri = process.env.MONGODB_URI || "";
// Transactions need a replica set: Atlas (mongodb+srv) or a URI naming one.
// A plain local mongod is standalone, so it runs without them.
const hasReplicaSet = uri.startsWith("mongodb+srv://") || /[?&]replicaSet=/.test(uri);

function database() {
  // During `next build` there may be no MONGODB_URI; sign-in then fails until it is set.
  if (!uri) return undefined;
  const client = getMongoClient();
  return mongodbAdapter(client.db(process.env.MONGODB_DB || "yt-plan"), hasReplicaSet ? { client } : undefined);
}

// Addresses auth requests may come from: BETTER_AUTH_URL is trusted already; add the
// Vercel deployment's own URLs and any extra ones in BETTER_AUTH_TRUSTED_ORIGINS
// (comma separated, e.g. a LAN address).
const trustedOrigins = [
  ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS || "").split(","),
  process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
  process.env.VERCEL_BRANCH_URL && `https://${process.env.VERCEL_BRANCH_URL}`,
  process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
]
  .map((o) => (o || "").trim())
  .filter(Boolean);

export const auth = betterAuth({
  appName: "YT Plan",
  database: database(),
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 8 },
  trustedOrigins,
  // Sign in once: the session lasts a year and every day of use pushes that year
  // forward, so a team member who opens the site now and then never signs in again.
  // The cookie is persistent (sign-in always sends rememberMe), so it survives
  // closing the browser.
  session: {
    expiresIn: 60 * 60 * 24 * 365, // 1 year
    updateAge: 60 * 60 * 24, // extended again after a day of use
    // Keep the session in a signed cookie for 5 minutes, so page loads and API calls
    // don't look it up in MongoDB every time.
    cookieCache: { enabled: true, maxAge: 5 * 60 },
  },
  plugins: [nextCookies()], // keep last
});
