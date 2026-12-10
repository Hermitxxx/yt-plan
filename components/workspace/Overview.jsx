"use client";

import { useMemo } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Icon } from "@astryxdesign/core/Icon";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { Table, pixel, proportional } from "@astryxdesign/core/Table";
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

// Home: a greeting with today's numbers and each channel's progress.
export default function Overview({ channels }) {
  const { statuses, sync } = useAllStatuses();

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

      <VStack gap={3}>
        <Heading level={3} accessibilityLevel={2}>
          Channels
        </Heading>
        <Table data={rows} columns={channelColumns} idKey="slug" hasHover verticalAlign="center" />
      </VStack>

    </Reveal>
  );
}
