// Saves one System B (iDeviceHelp Tracker) report to MongoDB: `node scripts/systemb-report.mjs`.
// The tracker page shows the newest report. Each research run adds a new report; old ones are kept.
// Each opportunity with a `trend` also shows as a card on the JOy Studio+ Trending tab (lib/systemb/trends.js);
// one whose `inPlan` starts "Already planned: Trending > <card>" puts a tracker badge on that card.
// Upload titles, dates and views are NOT stored here: the page logs them live from YouTube.
import { readFileSync } from "node:fs";
import { MongoClient } from "mongodb";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, "")])
);

const report = {
  runAt: new Date(),
  periodStart: "2026-11-12T00:00:00Z",
  periodEnd: new Date().toISOString(),
  dataSource:
    "RSS feed answered 503 on 12 Dec 2026; used the channel Videos tab, with exact dates and views read from each watch page.",
  whatChanged: [
    "The iOS 27.3 cycle is in full swing: Beta 1 (3 Nov) to Beta 3 (30 Nov), RC (7 Dec) and a 'should you update' video (10 Dec). The release is expected the week of 14 Dec.",
    "New device on the channel: Apple HomeView (27.3 update video, 10 Dec). Its first software video since launch.",
    "Tips videos are few but win: 'Enable MAX Volume on AirPods' (4 Dec) is the best non-beta video of the last 30 days.",
  ],
  releaseCycle:
    "Covers every iOS beta and RC within about a day of release, plus 2 to 3 videos per point release (leak, 'do this immediately', 'should you update').",
  opportunities: [
    {
      type: "Respond",
      urgency: "Publish within 72 hours",
      relevance: "Trending",
      topic: "iOS 27.3 is out: the 5 changes you'll actually notice on your iPhone",
      trend: "iOS 27.3 release",
      ic: "up",
      device: "iPhone 11 and later",
      inPlan: "Added: iPhone > Updates (iOS) > iOS 27 new features (also in Updates > iOS 27.3)",
      sourceVideoId: "N68DpcSAp1o",
      why: "Release expected the week of 14 Dec. US owners will search what changed and whether it is safe, the day it lands.",
      hook: "New StandBy, a new Health app, and Siri AI limits. What changed for you in plain English, and the 2 settings to check after updating.",
      evidence:
        "Feature list from 9to5Mac (4 Dec) and the 27.3 RC. Release date is expected, not confirmed by Apple. Re-check final release notes on release day.",
    },
    {
      type: "Respond",
      urgency: "Publish within 72 hours",
      relevance: "Trending",
      topic: "iOS 27.3 update stuck on 'Preparing' or 'Verifying': fixes in the right order",
      trend: "iOS 27.3 release",
      ic: "up",
      device: "iPhone 11 and later",
      inPlan: "Added: iPhone > Updates (iOS) > Update stuck or failed",
      sourceSignal: "Gap: iDeviceHelp covers what's new, not install problems",
      why: "Release-day searches for stuck updates spike every point release; the channel has no fix video for it.",
      hook: "Your iOS 27.3 update has been stuck for an hour? Try these 5 steps, easiest first. No computer needed for the first four.",
      evidence: "Evergreen pattern on every iOS release; steps match Apple's 'If your iPhone won't update' support guidance. Not yet observed for 27.3 itself.",
    },
    {
      type: "Improve",
      urgency: "This week",
      relevance: "Trending",
      topic: "AirPods too quiet after iOS 27? 4 volume limits to check, in order",
      trend: "AirPods too quiet after iOS 27",
      ic: "music",
      device: "AirPods Pro 2 and 3, AirPods 4, AirPods Max",
      inPlan: "Added: AirPods > Sound problems",
      sourceVideoId: "TT2AsDQAQh0",
      why: "113K views in a week on the source video shows strong demand. The fix is a set of real settings, not one 'max' switch.",
      hook: "Your AirPods aren't broken. iOS 27 has 4 places that cap volume, and most people only know one.",
      evidence:
        "Apple's Volume Limit and Headphone Safety settings, Hearing Protection on AirPods Pro 2 and 3, and the new iOS 27 volume slider in AirPods settings (MacRumors forums, Macworld). Low-volume reports are anecdotal.",
    },
    {
      type: "Improve",
      urgency: "This week",
      relevance: "Tip & Trick",
      topic: "Make your iPhone faster on iOS 27: what Game Mode and Low Power Mode really do",
      trend: "Make iPhone faster on iOS 27",
      ic: "spark",
      device: "iPhone",
      inPlan: "Added: iPhone > Lag and freezing",
      sourceVideoId: "ZdXgC0tl4nQ",
      why: "74K views for a 'beast mode' video. A clear, honest version answers the same search without a made-up mode.",
      hook: "There's no secret 'beast mode', but these 3 real settings make your iPhone feel quicker. We tested what actually changes.",
      evidence:
        "Game Mode exists since iOS 18 (Apple support 105118); iOS 27 improved Low Power Mode (9to5Mac). We could not see what setting the source video enables, so do not reference it.",
    },
    {
      type: "Respond",
      urgency: "This week",
      relevance: "Trending",
      topic: "Apple HomeView 27.3 update: how to install it and use the new Soundscapes",
      trend: "Apple HomeView 27.3 update",
      ic: "up",
      device: "Apple HomeView",
      inPlan: "Added: HomePod > Home hub (3 topics)",
      sourceVideoId: "dttRbjvJsXs",
      why: "Released 10 Dec, the third HomeView update in a month. New owners from holiday sales will need setup help.",
      hook: "Your HomeView just got a big update. How to install it from your iPhone and 3 new things worth turning on.",
      evidence: "HomeView 27.3 notes via MacRumors and 9to5Mac (10 Dec): Soundscapes app, Home Screen app hiding, Siri and Intercom fixes.",
    },
    {
      type: "Fill the gap",
      urgency: "This week",
      relevance: "Evergreen Fix",
      topic: "iPhone Duo inner screen line or crack along the fold: what Apple covers and what to do first",
      inPlan: "Already planned: Trending > iPhone Duo screen and hinge problems",
      sourceSignal: "Gap: iDeviceHelp did a water test and 'first things to do', not the crease or crack problem",
      why: "Apple has acknowledged a small number of inner displays cracking along the hinge. Owners want to know if they are covered.",
      hook: "A bright line just appeared on your iPhone Duo's fold? Don't pay $999 yet. Here's what to do before you book a repair.",
      evidence:
        "Apple support article 'iPhone Duo Troubleshooting Hinge Issues' (148323) and coverage from Macworld, Digital Trends and iFixit. Repair cost reports vary.",
    },
    {
      type: "Fill the gap",
      urgency: "This week",
      relevance: "Evergreen Fix",
      topic: "New iPhone for Christmas? Move everything from your old iPhone the right way",
      inPlan: "Already planned: Trending > New Apple gifts for Christmas. Added: iPhone > Tips for new iPhone owners",
      sourceSignal: "Gap: iDeviceHelp posted holiday gift ideas (24 Nov), not setup help",
      why: "Setup and transfer searches peak from 25 Dec. Publish before Christmas so it ranks in time.",
      hook: "Before you open the box: 3 things to do on your old iPhone so photos, texts and apps all move over.",
      evidence: "Seasonal evergreen. Steps follow Apple's Quick Start guide. Keep Apple Account sign-in issues out (Tech Analytic 360).",
    },
    {
      type: "Respond",
      urgency: "Evergreen",
      relevance: "Tip & Trick",
      topic: "The new StandBy in iOS 27.3: set up the new clock faces for your nightstand",
      trend: "iOS 27.3 release",
      ic: "up",
      device: "iPhone 11 and later",
      inPlan: "Added: iPhone > StandBy",
      sourceSignal: "Pattern: the iOS 27.3 run (6 videos in 30 days). Feature from the 27.3 notes, not a specific iDeviceHelp video",
      why: "iOS 27.3 brings the iPhone Duo's revamped StandBy to every iPhone, with new clock faces and Shared Albums in the Photos face.",
      hook: "Your iPhone just became a better bedside clock. Set up the new StandBy in under 2 minutes.",
      evidence: "9to5Mac iOS 27.3 feature roundup (4 Dec). Confirm availability on release day.",
    },
    {
      type: "Fill the gap",
      urgency: "Evergreen",
      relevance: "Evergreen Fix",
      topic: "iPhone 18 Pro restarts when Face ID fails or during Apple Pay: what to try",
      inPlan: "Already planned: Trending > iPhone 18 Pro Max (freezes or restarts when Face ID fails)",
      sourceSignal: "Gap: no iPhone 18 Pro fix video on the channel in 30 days",
      why: "Owners reported random restarts tied to Face ID and Apple Pay since launch; still searched as people upgrade for the holidays.",
      hook: "Your iPhone 18 Pro restarts when Face ID fails? Update first, then these 3 checks before you go to Apple.",
      evidence:
        "Reports in Macworld, Cybernews and IBTimes; PhoneArena says the Face ID failure was fixed in an update. Medium confidence, check current status before scripting.",
    },
    {
      type: "Fill the gap",
      urgency: "Evergreen",
      relevance: "Evergreen Fix",
      topic: "Control Center or Notification Center freezes on iOS 27: quick fixes",
      trend: "Control Center freezes on iOS 27",
      ic: "phone",
      device: "iPhone Air and others",
      inPlan: "Added: iPhone > Control Center",
      sourceSignal: "Gap: the channel's last bug roundup is from 29 Sep",
      why: "Apple has acknowledged a freeze in Notification Center and Control Center (reported on iPhone Air); the channel's bug video is from September.",
      hook: "Swipe down and your iPhone freezes? Here's the 30-second fix and the setting that stops it coming back.",
      evidence: "iPhone Mania iOS 27 bug roundup lists it as acknowledged with no fixed version yet. Medium confidence.",
    },
  ],
  outOfLane: [
    {
      topic: "Claude, ChatGPT and other AI apps on HomeView (voice-only, needs iOS 27.3)",
      source: "Apple HomeView Update 27.3 Released (10 Dec), per the 27.3 release notes",
      channel: "Tech Analytic 360",
    },
    {
      topic: "Siri AI usage limits and the iCloud+ plan for higher limits in iOS 27.3",
      source: "iOS 27.3 release coverage; not confirmed in a specific iDeviceHelp video",
      channel: "Tech Analytic 360",
    },
  ],
  skipped: [
    { videoId: "oxljwJpce2k", reason: "Release candidate: log only, too technical. Covered by the iOS 27.3 'what changed' Respond idea." },
    { videoId: "UL_ACXkMO-I", reason: "Beta: log only, too technical for the everyday audience." },
    { videoId: "gaQVlzPWdhQ", reason: "Beta: log only." },
    { videoId: "F05yYGIBCis", reason: "Beta: log only." },
    { videoId: "uqOjMouPArA", reason: "Beta: log only (566K views shows beta demand, but off-lane for JOy Studio+)." },
    { videoId: "iIRRRJ6qNIY", reason: "Unboxing: log only unless you ask for review-style ideas." },
    { videoId: "Mm9JJGHER8Q", reason: "Unreleased MacBook rumor and review style: log only." },
    { videoId: "EM6O-9Rh-5I", reason: "Gift guide: review style, log only. Turned into the 'new iPhone for Christmas' gap idea instead." },
    { videoId: "ssIV5Ya2k9s", reason: "News teaser with no fix or tip angle." },
    { videoId: "6t2qwZ4Eom0", reason: "Covered by the iOS 27.3 'what changed' idea." },
    { videoId: "h0mMR24Osf8", reason: "Older point-release news; JOy Studio+ already has iOS 27.2.1 topics." },
    { videoId: "ZOhnPUIptp4", reason: "iOS 27.2.1 is a month old; JOy Studio+ already has iOS 27.2.1 topics." },
  ],
  gaps: [
    "No iPad, Apple Watch or Mac fix videos in the last 30 days (only iPhone, AirPods and HomeView).",
    "No battery-drain video for iOS 27.2.1 or 27.3, a top everyday search after every update.",
    "No iPhone 18 Pro or iPhone Duo problem-fix videos, only 'first things' and a water test.",
    "No holiday setup or transfer help for new iPhone, AirPods or Apple Watch owners.",
  ],
};

const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const reports = client.db(env.MONGODB_DB || "yt-plan").collection("systemb_reports");
if (process.argv.includes("--replace-latest")) {
  // re-save today's run in place instead of adding a second report
  const latest = await reports.find().sort({ runAt: -1 }).limit(1).next();
  await reports.replaceOne({ _id: latest._id }, { ...report, runAt: latest.runAt, periodEnd: latest.periodEnd });
} else {
  await reports.insertOne(report);
}
console.log(`Saved System B report with ${report.opportunities.length} opportunities.`);
await client.close();
