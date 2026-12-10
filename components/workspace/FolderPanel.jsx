"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Table, pixel, proportional } from "@astryxdesign/core/Table";
import { leftAll, madeCount } from "@/lib/bases/logic";
import { Reveal } from "./motion";

// A folder: every list in it with its progress.
export default function FolderPanel({ ctx, f, actions }) {
  const { folders, config, deviceName } = ctx;
  const F = folders[f];
  const rows = F.items.map((x, i) => {
    const [done, count] = madeCount(ctx, F, x);
    return { id: String(i), i, x, done, count, left: leftAll(ctx, F, x) };
  });
  const videos = F.items.reduce((sum, x) => sum + (x.c || 0), 0);

  const columns = [
    {
      key: "name",
      header: "List",
      width: proportional(2),
      renderCell: (r) => <Button variant="ghost" size="sm" label={r.x.n} onClick={() => actions.selectItem(f, r.i)} />,
    },
    {
      key: "progress",
      header: "Topics done",
      width: proportional(1),
      renderCell: (r) =>
        r.count ? (
          <ProgressBar
            label={`${r.x.n} progress`}
            isLabelHidden
            value={r.done}
            max={r.count}
            variant="success"
            hasValueLabel
            formatValueLabel={(v, m) => `${v} of ${m}`}
          />
        ) : (
          <Text type="supporting" color="secondary">
            Not researched yet
          </Text>
        ),
    },
    {
      key: "left",
      header: "To make",
      width: pixel(110),
      renderCell: (r) => <Text hasTabularNumbers>{r.left}</Text>,
    },
    {
      key: "videos",
      header: "Videos on channel",
      width: pixel(160),
      renderCell: (r) => (
        <Text hasTabularNumbers color="secondary">
          {r.x.c ?? 0}
        </Text>
      ),
    },
  ];

  return (
    <Reveal gap={5}>
      <VStack gap={2}>
        <HStack gap={3} vAlign="center">
          <Heading level={2}>{F.f}</Heading>
          <Badge variant="neutral" label={`Phase ${F.ph}`} />
        </HStack>
        <Text color="secondary">
          {F.items.length} {config.folderItemsLabel} · {videos} {deviceName} videos already on the channel ·{" "}
          {F.items.filter((x) => !x.c).length} with no video yet
        </Text>
      </VStack>
      <Table data={rows} columns={columns} idKey="id" hasHover />
    </Reveal>
  );
}
