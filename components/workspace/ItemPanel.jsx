"use client";

import { useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Selector } from "@astryxdesign/core/Selector";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Breadcrumbs, BreadcrumbItem } from "@astryxdesign/core/Breadcrumbs";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Table, pixel, proportional } from "@astryxdesign/core/Table";
import { RANK_LABELS, STATUSES, isTrendTab, itemRows, leftOne } from "@/lib/bases/logic";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { Tooltip } from "@astryxdesign/core/Tooltip";
import { Reveal } from "./motion";

const RANK_VARIANTS = { S: "success", O: "warning", W: "neutral" };

// An item (account, game, model list...) or one of its apps: its topics, filterable, with a status per topic.
/** The search note and the phrase people type, for a tag's tooltip. */
const tagNote = (o) => [o.v, o.q && `People type “${o.q}”`].filter(Boolean).join(" · ");

export default function ItemPanel({ ctx, sel, filter, initialQuery = "", actions }) {
  const [query, setQuery] = useState(initialQuery);
  const { config, folders, deviceName, model } = ctx;
  const F = folders[sel.f];
  const it = F.items[sel.i];
  const a = it.apps ? sel.a : -1;
  const x = a >= 0 ? it.apps[a] : it;
  const rows = itemRows(ctx, F, it, a);
  const done = rows.filter((r) => r.status === "Done").length;
  const inProgress = rows.filter((r) => r.status === "In progress").length;
  const dropped = rows.filter((r) => r.status === "Dropped").length;
  const isClosedRow = (r) => r.status === "Done" || r.status === "Dropped";
  const selfChip = config.selfChip(it);
  // On phones the table keeps only Topic and Status so neither is squeezed.
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const hasGroups = !isNarrow && rows.some((r) => r.group);
  const noList = config.noListText && !x.p;

  const q = query.trim().toLowerCase();
  const shown = rows
    .map((r, k) => ({ ...r, id: `${r.key}|${k}`, number: k + 1 }))
    .filter((r) =>
      filter === "done"
        ? r.status === "Done"
        : filter === "dropped"
          ? r.status === "Dropped"
          : filter === "todo"
            ? !isClosedRow(r)
            : true
    )
    .filter((r) => !q || r.title.toLowerCase().includes(q) || (r.group || "").toLowerCase().includes(q));

  const columns = [
    ...(isNarrow ? [] : [{
      key: "number",
      header: "#",
      width: pixel(56),
      renderCell: (r) => (
        <Text type="supporting" color="secondary" hasTabularNumbers>
          {r.number}
        </Text>
      ),
    }]),
    {
      key: "title",
      header: "Topic",
      width: proportional(3),
      renderCell: (r) => (
        <VStack gap={1}>
          {/* Without a tag to hold it, the note shows when you hover the title. */}
          <Tooltip
            content={tagNote(r.o)}
            isEnabled={Boolean(tagNote(r.o)) && !(config.rankedSearch && r.o.r)}
            hasHoverIndication={false}
            alignment="start"
          >
            <Text
              weight="medium"
              color={isClosedRow(r) ? "secondary" : "primary"}
              hasStrikethrough={isClosedRow(r) && !r.up}
            >
              {r.title}
            </Text>
          </Tooltip>
          {/* Search notes and what people type sit in the tag's tooltip, not on the row. */}
          {((config.rankedSearch && r.o.r) || r.up) && (
            <HStack gap={2} vAlign="center" wrap="wrap">
              {config.rankedSearch && r.o.r && (
                <Tooltip content={tagNote(r.o)} isEnabled={Boolean(tagNote(r.o))} hasHoverIndication={false}>
                  <Badge variant={RANK_VARIANTS[r.o.r]} label={RANK_LABELS[r.o.r]} />
                </Tooltip>
              )}
              {r.up && (
                <Text type="supporting" color="secondary" maxLines={1}>
                  Uploaded: {r.uploaded[0]}
                  {r.uploaded.length > 1 ? ` (+${r.uploaded.length - 1} more)` : ""}
                </Text>
              )}
            </HStack>
          )}
        </VStack>
      ),
    },
    ...(hasGroups
      ? [
          {
            key: "group",
            header: "Group",
            width: proportional(1),
            renderCell: (r) => (
              <Text type="supporting" color="secondary">
                {r.group || "–"}
              </Text>
            ),
          },
        ]
      : []),
    {
      key: "status",
      header: "Status",
      width: pixel(isNarrow ? 156 : 170),
      renderCell: (r) =>
        r.up ? (
          <Badge variant="success" label="Uploaded" />
        ) : (
          <Selector
            label={`Status of ${r.title}`}
            isLabelHidden
            size="sm"
            variant="secondary"
            value={r.status}
            options={STATUSES}
            onChange={(v) => v && actions.setStatus(r.key, v)}
          />
        ),
    },
  ];

  const emptyTitle =
    rows.length === 0
      ? config.emptyListText || "No topics yet"
      : q
        ? "No topics match"
        : filter === "done"
          ? "Nothing done yet"
          : "Everything here is done";

  return (
    <Reveal gap={5}>
      <VStack gap={2}>
        <Breadcrumbs variant="supporting">
          <BreadcrumbItem onClick={() => actions.selectFolder(sel.f)} isCurrent={false}>
            {F.f}
          </BreadcrumbItem>
          {a >= 0 ? (
            <BreadcrumbItem onClick={() => actions.chooseApp(-1)} isCurrent={false}>
              {it.n}
            </BreadcrumbItem>
          ) : null}
          <BreadcrumbItem>{x.n}</BreadcrumbItem>
        </Breadcrumbs>
        <Heading level={2}>{x.n}</Heading>
        {model && <Badge variant="info" label={`Model view: ${model.label}. Statuses here are saved for this model only`} />}
      </VStack>

      {it.apps && (
        <VStack gap={2}>
          <TabList value={String(a)} onChange={(v) => actions.chooseApp(Number(v))} size="sm" hasDivider>
            {selfChip && (
              <Tab value="-1" label={selfChip} endContent={<Badge label={String(leftOne(ctx, F, it, -1))} />} />
            )}
            {it.apps.map((p, pi) => (
              <Tab key={pi} value={String(pi)} label={p.n} endContent={<Badge label={String(leftOne(ctx, F, it, pi))} />} />
            ))}
          </TabList>
        </VStack>
      )}

      <Text color="secondary">
        {[
          `${rows.length} topics`,
          `${done} done`,
          `${inProgress} in progress`,
          ...(dropped ? [`${dropped} dropped`] : []),
          `${x.c ?? 0} ${it.trend || isTrendTab(config, deviceName) ? "videos already on the channel" : `${deviceName} videos on the channel`}`,
        ].join(" · ")}
      </Text>

      {noList ? (
        <EmptyState title="Not researched yet" description={config.noListText} />
      ) : (
        <VStack gap={3}>
          <HStack hAlign="between" vAlign="center" gap={3} wrap="wrap">
            <SegmentedControl label="Show topics" value={filter} onChange={actions.setFilter} size="sm">
              <SegmentedControlItem value="todo" label={`To do (${rows.length - done - dropped})`} />
              <SegmentedControlItem value="done" label={`Done (${done})`} />
              <SegmentedControlItem value="dropped" label={`Dropped (${dropped})`} />
              <SegmentedControlItem value="all" label={`All (${rows.length})`} />
            </SegmentedControl>
            <TextInput
              label="Filter topics"
              isLabelHidden
              type="search"
              size="sm"
              width={260}
              placeholder="Filter topics"
              startIcon="search"
              value={query}
              onChange={setQuery}
              hasClear
            />
          </HStack>
          <Table
            data={shown}
            columns={columns}
            idKey="id"
            hasHover
            verticalAlign="top"
            emptyState={<EmptyState title={emptyTitle} isCompact />}
          />
        </VStack>
      )}

      {x.ex?.length > 0 && (
        <Collapsible
          defaultIsOpen={false}
          trigger={<Text weight="semibold">Already on the channel ({x.ex.length} examples)</Text>}
        >
          <List density="compact" listStyle="disc">
            {x.ex.map((e, k) => (
              <ListItem key={k} label={e} />
            ))}
          </List>
        </Collapsible>
      )}
    </Reveal>
  );
}
