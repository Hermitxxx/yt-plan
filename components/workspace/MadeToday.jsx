"use client";

import { useMemo } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { Badge } from "@astryxdesign/core/Badge";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { CheckCircleIcon as CheckCircleSolid } from "@heroicons/react/24/solid";
import { useAllStatuses } from "@/lib/bases/useAllStatuses";
import { Reveal } from "./motion";
import PageHeader, { useGreeting } from "./PageHeader";
import SyncBadge from "./SyncBadge";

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
function madeToday(channels, statuses, doneAt, doneBy, now) {
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const out = [];
  for (const c of channels) {
    const times = doneAt[c.slug] || {};
    for (const [key, at] of Object.entries(times)) {
      const t = Date.parse(at);
      if (statuses[c.slug]?.[key] !== "Done" || t < midnight.getTime()) continue;
      out.push({ id: `${c.slug}|${key}`, slug: c.slug, channel: c.name, at: t, by: doneBy[c.slug]?.[key], ...parseKey(key) });
    }
  }
  return out.sort((a, b) => b.at - a.at);
}

const timeOf = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

// The topics the team marked Done today. It follows the saved statuses, which sync every 15 s.
export default function MadeToday({ channels }) {
  const { statuses, doneAt, doneBy, sync } = useAllStatuses();
  const { date } = useGreeting();
  const made = useMemo(
    () => (sync === "connecting" ? [] : madeToday(channels, statuses, doneAt, doneBy, Date.now())),
    [channels, statuses, doneAt, doneBy, sync]
  );

  return (
    <Reveal gap={8}>
      <PageHeader
        eyebrow={date}
        title="Made today"
        description={`${made.length} ${made.length === 1 ? "topic" : "topics"} done`}
        end={<SyncBadge state={sync} />}
      />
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
    </Reveal>
  );
}
