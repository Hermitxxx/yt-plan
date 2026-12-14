"use client";

import { useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { MetadataList, MetadataListItem } from "@astryxdesign/core/MetadataList";
import { List, ListItem } from "@astryxdesign/core/List";
import { Table, pixel, proportional } from "@astryxdesign/core/Table";
import { Reveal, RevealItem, StaggerGrid } from "./motion";
import PageHeader from "./PageHeader";

const DAY = 86400000;
const TYPE_VARIANT = { Respond: "error", Improve: "info", "Fill the gap": "success" };
const URGENCY_VARIANT = { "Publish within 72 hours": "red", "This week": "orange", Evergreen: "neutral" };
const LANE_VARIANT = { Eligible: "success", "Log only": "neutral", "Out of lane": "warning" };

const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "not available");
const fmtDay = (iso) => (iso ? new Date(iso).toLocaleDateString("en-US", { weekday: "short" }) : "");
const fmtViews = (n) => (Number.isFinite(n) ? n.toLocaleString("en-US") : "not available");
const fmtStamp = (iso) =>
  iso ? new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";

function Figure({ label, value, note }) {
  return (
    <VStack gap={1}>
      <Text type="supporting" color="secondary">
        {label}
      </Text>
      <Heading level={2} type="display-3" accessibilityLevel={3}>
        {value}
      </Heading>
      {note && (
        <Text type="supporting" color="secondary">
          {note}
        </Text>
      )}
    </VStack>
  );
}

/** Rolling 30-day pattern analysis, worked out from the logged uploads. */
function patternsOf(uploads, now) {
  const recent = uploads.filter((u) => u.published && now - Date.parse(u.published) <= 30 * DAY);
  const count = (key) => {
    const m = new Map();
    for (const u of recent) for (const k of [].concat(u[key] || [])) m.set(k, (m.get(k) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  const withViews = recent.filter((u) => Number.isFinite(u.views));
  const avg = withViews.length ? Math.round(withViews.reduce((s, u) => s + u.views, 0) / withViews.length) : null;
  const hookViews = new Map();
  for (const u of withViews)
    for (const h of u.hooks || []) {
      const e = hookViews.get(h) || { n: 0, views: 0 };
      hookViews.set(h, { n: e.n + 1, views: e.views + u.views });
    }
  return {
    recent,
    perWeek: (recent.length / (30 / 7)).toFixed(1),
    avg,
    formats: count("format"),
    days: (() => {
      const m = new Map();
      for (const u of recent) m.set(fmtDay(u.published), (m.get(fmtDay(u.published)) || 0) + 1);
      return [...m.entries()].sort((a, b) => b[1] - a[1]);
    })(),
    hooks: [...hookViews.entries()]
      .map(([h, e]) => ({ h, n: e.n, avg: Math.round(e.views / e.n) }))
      .sort((a, b) => b.avg - a.avg),
    series: count("series").filter(([s]) => s),
    top: [...withViews].sort((a, b) => b.views - a.views).slice(0, 5),
  };
}

function OpportunityCard({ o, uploadsById, href, isDone }) {
  const src = o.sourceVideoId ? uploadsById.get(o.sourceVideoId) : null;
  return (
    <Card padding={5} height="100%">
      <VStack gap={4}>
        <HStack gap={2} wrap="wrap">
          <Badge variant={TYPE_VARIANT[o.type] || "neutral"} label={o.type} />
          <Badge variant={URGENCY_VARIANT[o.urgency] || "neutral"} label={o.urgency} />
          {o.relevance && <Badge variant="neutral" label={o.relevance} />}
        </HStack>
        <VStack gap={2}>
          <Heading level={4} accessibilityLevel={3}>
            {o.topic}
          </Heading>
          <Text color="secondary">{o.hook}</Text>
        </VStack>
        <MetadataList label={{ position: "top" }}>
          <MetadataListItem label="Source signal">
            {src ? (
              <Link href={src.url} isExternalLink>
                {src.title} ({fmtDate(src.published)})
              </Link>
            ) : (
              o.sourceSignal || "Gap"
            )}
          </MetadataListItem>
          <MetadataListItem label="Why now">{o.why}</MetadataListItem>
          <MetadataListItem label="Confidence and evidence">{o.evidence}</MetadataListItem>
          {o.inPlan && <MetadataListItem label="In the topic plan">{o.inPlan}</MetadataListItem>}
          {o.trend && !/^Already planned: Trending/.test(o.inPlan || "") && (
            <MetadataListItem label="Trend card">
              <Link href={`/joy-studio-plus?tab=Trending&item=${encodeURIComponent(o.trend)}`}>{o.trend}</Link>
            </MetadataListItem>
          )}
        </MetadataList>
        {href && (
          <HStack hAlign="between" vAlign="center" gap={3}>
            <Button label="Go to topic" href={href} variant="primary" size="sm" icon={<Icon icon={ArrowRightIcon} size="sm" />} />
            {isDone && <Badge variant="success" label="Done" />}
          </HStack>
        )}
      </VStack>
    </Card>
  );
}

const uploadColumns = [
  {
    key: "title",
    header: "Upload",
    width: proportional(3),
    renderCell: (u) => (
      <VStack gap={0.5}>
        <Link href={u.url} isExternalLink>
          {u.title}
        </Link>
        <Text type="supporting" color="secondary">
          {[u.device, u.os, u.series].filter(Boolean).join(" · ")}
        </Text>
      </VStack>
    ),
  },
  { key: "published", header: "Published", width: pixel(110), renderCell: (u) => <Text hasTabularNumbers>{fmtDate(u.published)}</Text> },
  { key: "format", header: "Format", width: proportional(1.2), renderCell: (u) => <Text>{u.format}</Text> },
  {
    key: "lane",
    header: "JOy Studio+",
    width: pixel(130),
    renderCell: (u) => <Badge variant={LANE_VARIANT[u.lane] || "neutral"} label={u.lane} />,
  },
  {
    key: "views",
    header: "Views",
    width: pixel(120),
    align: "end",
    renderCell: (u) => (
      <VStack gap={0}>
        <Text hasTabularNumbers>{fmtViews(u.views)}</Text>
        {u.viewsAt && (
          <Text type="supporting" color="secondary">
            {u.viewsExact ? "" : "about · "}
            {fmtDate(u.viewsAt)}
          </Text>
        )}
      </VStack>
    ),
  },
];

// System B trending page: iDeviceHelp's uploads turned into JOy Studio+ opportunities.
export default function IDeviceHelpTracker({ feed, report, links, done, channelUrl, feedUrl }) {
  const [tab, setTab] = useState("opportunities");
  const [type, setType] = useState("All");
  const [now] = useState(() => Date.now());
  const uploads = feed.uploads || [];
  const uploadsById = useMemo(() => new Map(uploads.map((u) => [u.videoId, u])), [uploads]);
  const p = useMemo(() => patternsOf(uploads, now), [uploads, now]);
  const opps = report?.opportunities || [];
  const shown = type === "All" ? opps : opps.filter((o) => o.type === type);
  const urgent = opps.filter((o) => o.urgency === "Publish within 72 hours").length;
  const newSinceReport = report ? uploads.filter((u) => u.published && Date.parse(u.published) > Date.parse(report.periodEnd)).length : 0;

  return (
    <Reveal gap={8}>
      <PageHeader
        eyebrow="System B · for JOy Studio+ only"
        isEyebrowAccent
        title="iDeviceHelp tracker"
        description={`${feed.checkedAt ? `Checked ${fmtStamp(feed.checkedAt)} from the ${feed.source.toLowerCase()}` : "Not checked yet"}${feed.isRefreshing ? " · checking YouTube for new uploads" : ""}${report ? ` · report from ${fmtStamp(report.runAt)}` : ""}`}
        end={
          <HStack gap={3} vAlign="center">
            <Link href="/joy-studio-plus?tab=Trending">Trending</Link>
            <Link href={channelUrl} isExternalLink>
              Channel
            </Link>
            <Link href={feedUrl} isExternalLink>
              RSS
            </Link>
          </HStack>
        }
      />

      {feed.source === "Saved log" || feed.source === "Unavailable" ? (
        <Banner
          status="warning"
          title="YouTube could not be reached, showing the saved log"
          description={feed.notes?.join(" ")}
          collapsible={false}
        />
      ) : (
        feed.notes?.length > 0 && (
          <Text type="supporting" color="secondary">
            YouTube's RSS feed for this channel is down on YouTube's side (it answers 503 while other channels' feeds work), so
            uploads are read from the channel's Videos tab. Titles and dates are exact; views on older uploads are rounded.
          </Text>
        )
      )}
      {newSinceReport > 0 && (
        <Banner
          status="info"
          title={`${newSinceReport} new ${newSinceReport === 1 ? "upload" : "uploads"} since the last report`}
          description="They are logged below. The next research run turns them into opportunities."
          collapsible={false}
        />
      )}

      <StaggerGrid columns={{ minWidth: 140, max: 5, repeat: "fit" }} gap={6}>
        <RevealItem>
          <Figure label="Uploads, last 30 days" value={p.recent.length} note={`${p.perWeek} a week`} />
        </RevealItem>
        <RevealItem>
          <Figure label="Average views" value={p.avg ? p.avg.toLocaleString("en-US") : "n/a"} note="last 30 days" />
        </RevealItem>
        <RevealItem>
          <Figure label="Opportunities" value={opps.length} note="for JOy Studio+" />
        </RevealItem>
        <RevealItem>
          <Figure label="Publish within 72 h" value={urgent} />
        </RevealItem>
        <RevealItem>
          <Figure label="Out-of-lane signals" value={report?.outOfLane?.length || 0} />
        </RevealItem>
      </StaggerGrid>

      <TabList value={tab} onChange={setTab} hasDivider>
        <Tab value="opportunities" label={`Opportunities · ${opps.length}`} />
        <Tab value="uploads" label={`Uploads · ${uploads.length}`} />
        <Tab value="patterns" label="Patterns" />
        <Tab value="signals" label="Skipped and out of lane" />
      </TabList>

      {tab === "opportunities" &&
        (opps.length ? (
          <VStack gap={5}>
            {report?.whatChanged?.length > 0 && (
              <VStack gap={2}>
                <Text type="label">What changed</Text>
                <List density="compact" listStyle="disc">
                  {report.whatChanged.map((w, k) => (
                    <ListItem key={k} label={w} />
                  ))}
                </List>
              </VStack>
            )}
            <SegmentedControl
              label="Opportunity type"
              value={type}
              onChange={setType}
            >
              {["All", "Respond", "Improve", "Fill the gap"].map((t) => (
                <SegmentedControlItem
                  key={t}
                  value={t}
                  label={t === "All" ? `All · ${opps.length}` : `${t} · ${opps.filter((o) => o.type === t).length}`}
                />
              ))}
            </SegmentedControl>
            <StaggerGrid columns={{ minWidth: 340, max: 3, repeat: "fit" }}>
              {shown.map((o, k) => (
                <RevealItem key={`${type}-${k}`}>
                  <OpportunityCard o={o} uploadsById={uploadsById} href={links?.[o.topic]} isDone={Boolean(done?.[o.topic])} />
                </RevealItem>
              ))}
            </StaggerGrid>
          </VStack>
        ) : (
          <EmptyState title="No report yet" description="Run a System B research pass to fill this in." isCompact />
        ))}

      {tab === "uploads" && (
        <VStack gap={3}>
          <Text type="supporting" color="secondary">
            Every upload is logged (append-only). Views show the last check; never estimated.
          </Text>
          <Table
            data={uploads}
            columns={uploadColumns}
            idKey="videoId"
            hasHover
            emptyState={<EmptyState title="No uploads logged yet" isCompact />}
          />
        </VStack>
      )}

      {tab === "patterns" && (
        <VStack gap={8}>
          <StaggerGrid columns={{ minWidth: 300, max: 2, repeat: "fit" }} gap={8}>
            <VStack gap={3}>
              <Heading level={3} accessibilityLevel={2}>
                Topic mix
              </Heading>
              {p.formats.map(([f, n]) => (
                <ProgressBar key={f} label={f} value={n} max={Math.max(p.recent.length, 1)} hasValueLabel formatValueLabel={(v) => `${v}`} />
              ))}
            </VStack>
            <VStack gap={3}>
              <Heading level={3} accessibilityLevel={2}>
                Cadence
              </Heading>
              <Text>
                {p.recent.length} uploads in 30 days, about {p.perWeek} a week. Busiest days:{" "}
                {p.days
                  .slice(0, 3)
                  .map(([d, n]) => `${d} (${n})`)
                  .join(", ") || "n/a"}
                .
              </Text>
              {p.series.length > 0 && (
                <Text color="secondary">
                  Recurring series: {p.series.map(([s, n]) => `${s} (${n} videos)`).join(", ")}.
                </Text>
              )}
              {report?.releaseCycle && <Text color="secondary">{report.releaseCycle}</Text>}
            </VStack>
          </StaggerGrid>
          <Divider />
          <StaggerGrid columns={{ minWidth: 300, max: 2, repeat: "fit" }} gap={8}>
            <VStack gap={3}>
              <Heading level={3} accessibilityLevel={2}>
                Winning hooks
              </Heading>
              <List density="compact" edge="flush">
                {p.hooks.map((h) => (
                  <ListItem
                    key={h.h}
                    label={h.h}
                    description={`${h.n} ${h.n === 1 ? "video" : "videos"}`}
                    endContent={
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        avg {h.avg.toLocaleString("en-US")}
                      </Text>
                    }
                  />
                ))}
              </List>
            </VStack>
            <VStack gap={3}>
              <Heading level={3} accessibilityLevel={2}>
                Top 5 by views, last 30 days
              </Heading>
              <List density="compact" edge="flush" listStyle="decimal">
                {p.top.map((u) => (
                  <ListItem
                    key={u.videoId}
                    label={u.title}
                    href={u.url}
                    description={`${fmtDate(u.published)} · ${u.format}`}
                    endContent={
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        {fmtViews(u.views)}
                      </Text>
                    }
                  />
                ))}
              </List>
            </VStack>
          </StaggerGrid>
          {report?.gaps?.length > 0 && (
            <>
              <Divider />
              <VStack gap={3}>
                <Heading level={3} accessibilityLevel={2}>
                  Gaps iDeviceHelp is not covering
                </Heading>
                <List density="compact" listStyle="disc">
                  {report.gaps.map((g, k) => (
                    <ListItem key={k} label={g} />
                  ))}
                </List>
              </VStack>
            </>
          )}
        </VStack>
      )}

      {tab === "signals" && (
        <StaggerGrid columns={{ minWidth: 320, max: 2, repeat: "fit" }} gap={8}>
          <VStack gap={3}>
            <Heading level={3} accessibilityLevel={2}>
              Out-of-lane signals
            </Heading>
            <Text type="supporting" color="secondary">
              Not for JOy Studio+. Listed so you can decide.
            </Text>
            {report?.outOfLane?.length ? (
              <List edge="flush">
                {report.outOfLane.map((s, k) => (
                  <ListItem key={k} label={s.topic} description={s.source} endContent={<Badge variant="warning" label={s.channel} />} />
                ))}
              </List>
            ) : (
              <EmptyState title="Nothing out of lane" isCompact />
            )}
          </VStack>
          <VStack gap={3}>
            <Heading level={3} accessibilityLevel={2}>
              Skipped
            </Heading>
            <Text type="supporting" color="secondary">
              Tracked, but not turned into a JOy Studio+ topic.
            </Text>
            {report?.skipped?.length ? (
              <List edge="flush" density="compact">
                {report.skipped.map((s, k) => {
                  const u = uploadsById.get(s.videoId);
                  return <ListItem key={k} label={u?.title || s.title} href={u?.url} description={s.reason} />;
                })}
              </List>
            ) : (
              <EmptyState title="Nothing skipped" isCompact />
            )}
          </VStack>
        </StaggerGrid>
      )}
    </Reveal>
  );
}
