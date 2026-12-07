# YT Plan

One website with the topic research base of every channel: Tech Analytics 360, FixSonic, Joy Studio Plus, DeviceCare+ and Social Analytic 360.

Built with Next.js 16, React 19, JavaScript and Tailwind CSS 4. Needs Node.js 20.9 or newer.

## Run it on this PC

```
npm install
```

Create a `.env.local` file (see `.env.example`) with your MongoDB connection string:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=yt-plan
```

Then start the dev server:

```
npm run dev
```

Then open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com, click **Add New → Project**, import the repo, add `MONGODB_URI` (and optionally `MONGODB_DB`) in **Environment Variables**, and press **Deploy**. Vercel detects Next.js by itself.

Or with the Vercel CLI: `npx vercel --prod`

## Update a base

Each channel's base is one HTML file in `public/bases/`. Replace the file with the newer version and redeploy.

## Note

Status changes (Pending, In progress, Done) are synced to MongoDB via `/api/statuses` so teammates see each other's updates.
