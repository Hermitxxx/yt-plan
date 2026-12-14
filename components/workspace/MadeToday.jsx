"use client";

import { useEffect, useMemo, useState } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Divider } from "@astryxdesign/core/Divider";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { CheckCircleIcon as CheckCircleSolid } from "@heroicons/react/24/solid";
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useAllStatuses } from "@/lib/bases/useAllStatuses";
import { Reveal } from "./motion";
import PageHeader from "./PageHeader";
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

const pad = (n) => String(n).padStart(2, "0");
/** A local calendar day as "YYYY-MM-DD". */
const dayKeyOf = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
/** Local midnight of a "YYYY-MM-DD" day. */
const dateOfKey = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const shiftDay = (k, by) => {
  const d = dateOfKey(k);
  d.setDate(d.getDate() + by);
  return dayKeyOf(d);
};
const isDayKey = (k) => typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k);

/** Every topic that is Done and has a done time, newest first. */
function allMade(channels, statuses, doneAt, doneBy) {
  const out = [];
  for (const c of channels) {
    const times = doneAt[c.slug] || {};
    for (const [key, at] of Object.entries(times)) {
      const t = Date.parse(at);
      if (statuses[c.slug]?.[key] !== "Done" || Number.isNaN(t)) continue;
      out.push({ id: `${c.slug}|${key}`, slug: c.slug, channel: c.name, at: t, day: dayKeyOf(t), by: doneBy[c.slug]?.[key], ...parseKey(key) });
    }
  }
  return out.sort((a, b) => b.at - a.at);
}

const timeOf = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const longDate = (k) => dateOfKey(k).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortDate = (k) => dateOfKey(k).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const countLabel = (n) => `${n} ${n === 1 ? "topic" : "topics"} done`;

// The topics the team marked Done on a day, today by default, with every earlier day kept
// as history. It follows the saved statuses (each Done topic keeps its done time), which sync every 15 s.
export default function MadeToday({ channels }) {
  const { statuses, doneAt, doneBy, sync } = useAllStatuses();
  // the day shown: read after mount (and from ?day=) so server and browser agree
  const [today, setToday] = useState(null);
  const [day, setDay] = useState(null);
  useEffect(() => {
    const now = dayKeyOf(Date.now());
    const asked = new URLSearchParams(window.location.search).get("day");
    setToday(now);
    setDay(isDayKey(asked) && asked <= now ? asked : now);
  }, []);
  const pick = (k) => {
    setDay(k);
    const url = new URL(window.location.href);
    if (k === today) url.searchParams.delete("day");
    else url.searchParams.set("day", k);
    window.history.replaceState(null, "", url);
  };

  const made = useMemo(
    () => (sync === "connecting" ? [] : allMade(channels, statuses, doneAt, doneBy)),
    [channels, statuses, doneAt, doneBy, sync]
  );
  const shown = useMemo(() => made.filter((t) => t.day === day), [made, day]);
  // every day that has something made, newest first, with its count
  const days = useMemo(() => {
    const counts = new Map();
    for (const t of made) counts.set(t.day, (counts.get(t.day) || 0) + 1);
    return [...counts].map(([k, n]) => ({ k, n }));
  }, [made]);
  const earlier = days.filter((d) => d.k !== day);

  const isToday = day && day === today;
  const title = !day ? "Made today" : isToday ? "Made today" : day === shiftDay(today, -1) ? "Made yesterday" : `Made on ${shortDate(day)}`;

  return (
    <Reveal gap={8}>
      <PageHeader
        eyebrow={day ? longDate(day) : ""}
        title={title}
        description={countLabel(shown.length)}
        end={
          <HStack gap={2} vAlign="center" wrap="wrap">
            <IconButton
              label="Previous day"
              icon={<Icon icon={ChevronLeftIcon} size="sm" />}
              variant="secondary"
              size="sm"
              isDisabled={!day}
              onClick={() => pick(shiftDay(day, -1))}
            />
            <Button label="Today" variant="secondary" size="sm" isDisabled={!day || isToday} onClick={() => pick(today)} />
            <IconButton
              label="Next day"
              icon={<Icon icon={ChevronRightIcon} size="sm" />}
              variant="secondary"
              size="sm"
              isDisabled={!day || isToday}
              onClick={() => pick(shiftDay(day, 1))}
            />
            <SyncBadge state={sync} />
          </HStack>
        }
      />
      {shown.length ? (
        <List edge="padded" data-made-today="">
          {shown.map((t) => (
            <ListItem
              key={t.id}
              href={`/${t.slug}?tab=${encodeURIComponent(t.device)}&item=${encodeURIComponent(t.item)}${t.app ? `&app=${encodeURIComponent(t.app)}` : ""}&topic=${encodeURIComponent(t.title)}`}
              label={t.title}
              description={[t.channel, t.device, t.item, t.app, t.by && `by ${t.by}`].filter(Boolean).join(" · ")}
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
        <EmptyState title={isToday || !day ? "Nothing made yet today" : "Nothing made on this day"} isCompact />
      )}

      {earlier.length > 0 && (
        <>
          <Divider />
          <VStack gap={3}>
            <Heading level={3} accessibilityLevel={2}>
              History
            </Heading>
            <List edge="padded" data-made-history="">
              {earlier.map(({ k, n }) => (
                <ListItem
                  key={k}
                  label={k === today ? "Today" : k === shiftDay(today, -1) ? "Yesterday" : longDate(k)}
                  startContent={<Icon icon={CalendarDaysIcon} size="md" color="secondary" />}
                  endContent={
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {countLabel(n)}
                    </Text>
                  }
                  onClick={() => pick(k)}
                />
              ))}
            </List>
          </VStack>
        </>
      )}
    </Reveal>
  );
}
