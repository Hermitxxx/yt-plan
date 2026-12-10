"use client";

import { useMemo } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Icon } from "@astryxdesign/core/Icon";
import { Badge } from "@astryxdesign/core/Badge";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Table, pixel, proportional } from "@astryxdesign/core/Table";
import { CheckCircleIcon as CheckCircleSolid } from "@heroicons/react/24/solid";
import { useAllStatuses } from "@/lib/bases/useAllStatuses";
import { CHANNEL_ICONS } from "./channelIcons";
import { Reveal, RevealItem, StaggerGrid } from "./motion";
import PageHeader, { useGreeting } from "./PageHeader";
import SyncBadge from "./SyncBadge";

/** Topic progress of one channel, with the team's saved statuses applied. */
function progressOf(channel, saved) {
  let teamDone = 0;
  let inProgress = 0;
  let dropped = 0;
  for (const key of channel.openKeys) {
    const s = saved[key];
    if (s === "Done") teamDone++;
    else if (s === "In progress") inProgress++;
    else if (s === "Dropped") dropped++;
  }
  const done = channel.uploaded + teamDone;
  return { done, inProgress, dropped, left: channel.total - done - dropped, total: channel.total };
}

/** Where a status key points: "iPhone/Apple Account>iCloud#Title@model". */
function parseKey(key) {
  const slash = key.indexOf("/");
  const hash = key.indexOf("#", slash + 1);
  const device = key.slice(0, slash);
  const [item, app] = key.slice(slash + 1, hash).split(">");
  const title = key.slice(hash + 1).replace(/@[^@\s]+$/, "");
  return { device, item, app, title };
}

/** Topics the team marked Done since local midnight, newest first. */
function madeToday(channels, statuses, doneAt, now) {
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const out = [];
  for (const c of channels) {
    const times = doneAt[c.slug] || {};
    for (const [key, at] of Object.entries(times)) {
      const t = Date.parse(at);
      if (statuses[c.slug]?.[key] !== "Done" || t < midnight.getTime()) continue;
      out.push({ id: `${c.slug}|${key}`, slug: c.slug, channel: c.name, at: t, ...parseKey(key) });
    }
  }
  return out.sort((a, b) => b.at - a.at);
}

const timeOf = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const channelColumns = [
  {
    key: "name",
    header: "Channel",
    width: proportional(2),
    renderCell: (c) => (
      <HStack gap={3} vAlign="center">
        <Icon icon={CHANNEL_ICONS[c.slug]} size="sm" color="secondary" />
        <VStack gap={0.5}>
          <Link href={`/${c.slug}`}>{c.name}</Link>
          <Text type="supporting" color="secondary" maxLines={1}>
            {c.lane}
          </Text>
        </VStack>
      </HStack>
    ),
  },
  {
    key: "progress",
    header: "Done",
    width: proportional(1.4),
    renderCell: (c) => (
      <ProgressBar
        label={`${c.name}: done`}
        isLabelHidden
        value={c.progress.done}
        max={Math.max(c.progress.total, 1)}
        variant="success"
        hasValueLabel
        formatValueLabel={(v) => `${v} of ${c.progress.total}`}
      />
    ),
  },
  {
    key: "inProgress",
    header: "In progress",
    width: pixel(120),
    renderCell: (c) => <Text hasTabularNumbers>{c.progress.inProgress}</Text>,
  },
  {
    key: "left",
    header: "To make",
    width: pixel(110),
    renderCell: (c) => <Text hasTabularNumbers>{c.progress.left.toLocaleString()}</Text>,
  },
];


function Figure({ label, value, note }) {
  return (
    <VStack gap={1}>
      <Text type="supporting" color="secondary">
        {label}
      </Text>
      <Heading level={2} type="display-3" accessibilityLevel={3}>
        {value.toLocaleString()}
      </Heading>
      {note && (
        <Text type="supporting" color="secondary">
          {note}
        </Text>
      )}
    </VStack>
  );
}

// Home: a greeting with today's numbers, the topics made today, and each channel's progress.
export default function Overview({ channels }) {
  const { statuses, doneAt, sync } = useAllStatuses();
  // straight from the saved statuses, so it follows every change (the team's sync pulls every 15 s)
  const made = useMemo(
    () => (sync === "connecting" ? [] : madeToday(channels, statuses, doneAt, Date.now())),
    [channels, statuses, doneAt, sync]
  );
  const { date, greeting } = useGreeting();

  const rows = useMemo(
    () => channels.map((c) => ({ ...c, progress: progressOf(c, statuses[c.slug] || {}) })),
    [channels, statuses]
  );
  const totals = rows.reduce(
    (t, c) => ({
      total: t.total + c.progress.total,
      done: t.done + c.progress.done,
      inProgress: t.inProgress + c.progress.inProgress,
      dropped: t.dropped + c.progress.dropped,
      left: t.left + c.progress.left,
    }),
    { total: 0, done: 0, inProgress: 0, dropped: 0, left: 0 }
  );
  const pct = totals.total ? Math.round((totals.done / totals.total) * 100) : 0;

  return (
    <Reveal gap={10}>
      <PageHeader
        eyebrow={date}
        title={`${greeting}.`}
        end={<SyncBadge state={sync} />}
      />

      <StaggerGrid columns={{ minWidth: 140, max: 5, repeat: "fit" }} gap={6}>
        <RevealItem>
          <Figure label="Researched" value={totals.total} />
        </RevealItem>
        <RevealItem>
          <Figure label="Done" value={totals.done} note={`${pct}% of researched topics`} />
        </RevealItem>
        <RevealItem>
          <Figure label="In progress" value={totals.inProgress} />
        </RevealItem>
        <RevealItem>
          <Figure label="Dropped" value={totals.dropped} />
        </RevealItem>
        <RevealItem>
          <Figure label="To make" value={totals.left} />
        </RevealItem>
      </StaggerGrid>

      <Divider />

      <VStack gap={3} id="made-today">
        <HStack hAlign="between" vAlign="center" paddingInline={4}>
          <Heading level={3} accessibilityLevel={2}>
            Made today
          </Heading>
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {made.length}
          </Text>
        </HStack>
        {made.length ? (
          <List edge="padded" data-made-today="">
            {made.map((t) => (
              <ListItem
                key={t.id}
                href={`/${t.slug}?tab=${encodeURIComponent(t.device)}`}
                label={t.title}
                description={[t.channel, t.device, t.item, t.app].filter(Boolean).join(" · ")}
                startContent={<Icon icon={CheckCircleSolid} size="md" color="success" />}
                endContent={
                  <HStack gap={3} vAlign="center">
                    <Badge variant="success" label="Done" />
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {timeOf(t.at)}
                    </Text>
                  </HStack>
                }
              />
            ))}
          </List>
        ) : (
          <EmptyState title="Nothing made yet today" isCompact />
        )}
      </VStack>

      <VStack gap={3}>
        <Heading level={3} accessibilityLevel={2}>
          Channels
        </Heading>
        <Table data={rows} columns={channelColumns} idKey="slug" hasHover verticalAlign="center" />
      </VStack>

    </Reveal>
  );
}
