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

## How the code is laid out

The site uses the Astryx design system with the Gothic theme (`astryx-themes.js`, `app/globals.css`), Lenis for smooth scrolling and Framer Motion for the entrance animations.

- `app/layout.js`: loads the sidebar tree (channels and their devices) and wraps every page in `AppFrame`.
- `app/page.js`: the team overview (greeting, totals, what to make today, each channel's progress, all trends).
- `app/[channel]/page.js`: one device of a channel. `?tab=PS5` or `?tab=Trending` picks the device or tab by name; the sidebar links set it.
- `components/workspace/`: the app frame with the collapsible sidebar and top bar (`AppFrame`), the page header (`PageHeader`), the overview, the channel workspace (`ChannelWorkspace`, `FolderNav`, `FolderPanel`, `ItemPanel`, `TrendBoard`), smooth scrolling (`SmoothScroll`) and motion presets (`motion.jsx`).
- `data/bases/<slug>.js`: each channel's topic data (devices, folders, items, apps and topic lists).
- `lib/bases/configs/<slug>.jsx`: each channel's texts, colours, icons and options.
- `lib/bases/logic.js`: counting and filtering helpers (topics left, done, model filter, trending lists).
- `lib/bases/useBaseSync.js`: React hook that keeps statuses in step with MongoDB.
- `lib/bases/useAllStatuses.js` and `lib/bases/summary.js`: statuses and counts for the overview page.

## Update a base

Edit the channel's file in `data/bases/` (add or change topics there) and redeploy.

## Note

Status changes (Pending, In progress, Done) are synced to MongoDB via `/api/statuses` so teammates see each other's updates.
