// The one shared team account. Sign-in asks only for its password; the email
// stays on the server. Set WORKSPACE_EMAIL in .env.local to change it.
export const WORKSPACE_EMAIL = (process.env.WORKSPACE_EMAIL || "team@yt-plan.local").toLowerCase();
export const WORKSPACE_NAME = "Xpro IT";
