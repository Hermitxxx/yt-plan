// Set the team password. The first run creates the shared account; later runs
// change its password and sign out every browser that was signed in.
//   node --env-file=.env.local scripts/set-password.mjs "new-password"
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Usage: node --env-file=.env.local scripts/set-password.mjs "password (8+ characters)"');
  process.exit(1);
}
const uri = process.env.MONGODB_URI;
if (!uri || !process.env.BETTER_AUTH_SECRET) {
  console.error("MONGODB_URI and BETTER_AUTH_SECRET must be set in .env.local");
  process.exit(1);
}
// keep in step with lib/workspace-account.js
const email = (process.env.WORKSPACE_EMAIL || "team@yt-plan.local").toLowerCase();

const client = new MongoClient(uri);
const hasReplicaSet = uri.startsWith("mongodb+srv://") || /[?&]replicaSet=/.test(uri);
const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.MONGODB_DB || "yt-plan"), hasReplicaSet ? { client } : undefined),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
});

try {
  const ctx = await auth.$context;
  const found = await ctx.internalAdapter.findUserByEmail(email);
  if (!found) {
    await auth.api.signUpEmail({ body: { name: "Xpro IT", email, password } });
    console.log("Team account created. Sign in with this password.");
  } else {
    await ctx.internalAdapter.updatePassword(found.user.id, await ctx.password.hash(password));
    await ctx.internalAdapter.deleteUserSessions(found.user.id);
    console.log("Password changed. Every browser has been signed out and needs the new password.");
  }
} catch (err) {
  console.error("Could not set the password:", err.body?.message || err.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
