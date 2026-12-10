"use client";

import { useEffect, useState } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";

/** Today's date and a time-of-day greeting, read after mount so server and browser agree. */
export function useGreeting() {
  const [now, setNow] = useState(null);
  useEffect(() => setNow(new Date()), []);
  if (!now) return { date: "", greeting: "Hello" };
  const h = now.getHours();
  return {
    date: now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
    greeting: h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening",
  };
}

// Small line above, page title, one line of context, and anything that belongs at the end of the row.
export default function PageHeader({ eyebrow, title, description, end, isEyebrowAccent = false }) {
  return (
    <HStack hAlign="between" vAlign="end" gap={4} wrap="wrap">
      <VStack gap={2}>
        {isEyebrowAccent ? (
          <Text weight="semibold" color="accent">
            {eyebrow}
          </Text>
        ) : (
          <Text type="supporting" color="secondary">
            {eyebrow || "\u00a0"}
          </Text>
        )}
        <Heading level={1} type="display-3">
          {title}
        </Heading>
        {description && <Text color="secondary">{description}</Text>}
      </VStack>
      {end}
    </HStack>
  );
}
