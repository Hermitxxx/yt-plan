"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Icon } from "@astryxdesign/core/Icon";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { List, ListItem } from "@astryxdesign/core/List";
import { Link } from "@astryxdesign/core/Link";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { FireIcon } from "@heroicons/react/24/outline";
import { isRowClosed, trendRows } from "@/lib/bases/logic";
import { RevealItem, StaggerGrid } from "./motion";
import { svgIcon } from "./svgIcon";

// A device's Trending folder (and JOy's Updates tab): one card per trend with heat, why it matters and its first topics.
export default function TrendBoard({ ctx, f = 0, actions }) {
  const { config, all, folders, deviceName, st } = ctx;
  const isUpdates = deviceName === "Updates";
  const items = folders[f]?.items || [];

  if (!items.length) {
    return (
      <EmptyState
        title="No trends right now"
        description={`Nothing is trending for ${deviceName} at the moment. New trend cards for ${deviceName} show up here.`}
      />
    );
  }

  return (
    <VStack gap={5}>
      {items.some((x) => x.tracker) && (
        <Text type="supporting" color="secondary">
          Cards marked iDeviceHelp tracker come from the <Link href="/idevicehelp">iDeviceHelp tracker</Link> and update with each new report.
        </Text>
      )}
      <StaggerGrid columns={{ minWidth: 320, max: 3, repeat: "fit" }}>
        {items.map((x, i) => {
          const rows = trendRows(all, deviceName, x);
          const left = rows.filter((r) => !isRowClosed(r, st)).length;
          const TrendIcon = svgIcon(config.icons, x.ic) || FireIcon;
          return (
            <RevealItem key={i}>
              <ClickableCard
                label={`Open ${x.n}`}
                padding={5}
                height="100%"
                onClick={() => (x.link ? actions.goLink(x.link) : actions.selectItem(f, i))}
              >
                <VStack gap={4}>
                  {(x.today || x.tracker) && (
                    <HStack gap={2} wrap="wrap">
                      {x.today && <Badge variant="error" label="Make today" />}
                      {x.tracker && <Badge variant="info" label={`iDeviceHelp tracker · ${x.tracker.join(", ")}`} />}
                    </HStack>
                  )}
                  <HStack gap={3} vAlign="center">
                      <NavIcon icon={<Icon icon={TrendIcon} size="sm" />} />
                      <VStack gap={0.5}>
                        <Heading level={4} accessibilityLevel={3}>
                          {x.n}
                        </Heading>
                        <Text type="supporting" color="secondary">
                          {[x.dev, x.since && (isUpdates ? x.since : `since ${x.since}`)].filter(Boolean).join(" · ")}
                        </Text>
                      </VStack>
                  </HStack>
                  {x.why && <Text color="secondary">{x.why}</Text>}
                  {x.heat ? (
                    <ProgressBar
                      label="Heat"
                      value={x.heat}
                      max={5}
                      variant={x.heat >= 4 ? "error" : x.heat >= 3 ? "warning" : "neutral"}
                      hasValueLabel
                      formatValueLabel={(v) => `${v} / 5`}
                    />
                  ) : null}
                  <List density="compact" listStyle="decimal">
                    {rows.slice(0, 4).map((r, k) => (
                      <ListItem
                        key={k}
                        label={
                          <Text hasStrikethrough={isRowClosed(r, st)} color={isRowClosed(r, st) ? "secondary" : "primary"}>
                            {r.o.t}
                          </Text>
                        }
                      />
                    ))}
                  </List>
                  <Text type="supporting" color="secondary">
                    {rows.length > 4 ? `+${rows.length - 4} more · ` : ""}
                    {x.c ?? 0} on the channel · {left} to make
                  </Text>
                </VStack>
              </ClickableCard>
            </RevealItem>
          );
        })}
      </StaggerGrid>
    </VStack>
  );
}
