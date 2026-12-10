// Make a team account (sign-up is closed on the site).
//   node --env-file=.env.local scripts/create-user.mjs "Name" name@example.com "password"
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password) {
  console.error('Usage: node --env-file=.env.local scripts/create-user.mjs "Name" email "password"');
  process.exit(1);
}
if (!process.env.MONGODB_URI || !process.env.BETTER_AUTH_SECRET) {
  console.error("MONGODB_URI and BETTER_AUTH_SECRET must be set in .env.local");
  process.exit(1);
}

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);
const hasReplicaSet = uri.startsWith("mongodb+srv://") || /[?&]replicaSet=/.test(uri);
const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.MONGODB_DB || "yt-plan"), hasReplicaSet ? { client } : undefined),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
});

try {
  const res = await auth.api.signUpEmail({ body: { name, email, password } });
  console.log(`Created ${res.user.name} <${res.user.email}>`);
} catch (err) {
  console.error("Could not create the account:", err.body?.message || err.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
