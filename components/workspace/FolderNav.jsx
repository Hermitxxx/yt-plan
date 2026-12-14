"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Icon } from "@astryxdesign/core/Icon";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Squares2X2Icon, FolderIcon, RectangleStackIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import { Kbd } from "@astryxdesign/core/Kbd";
import { leftAll } from "@/lib/bases/logic";
import { svgIcon } from "./svgIcon";
import { buildIndex, search, highlightParts } from "@/lib/bases/search";

const KIND_ICON = { folder: FolderIcon, item: RectangleStackIcon, app: RectangleStackIcon, topic: DocumentTextIcon };

/** A name with the typed words in bold orange. */
function Marked({ name, tokens }) {
  return highlightParts(name, tokens).map(([part, isMatch], k) =>
    isMatch ? (
      <Text key={k} as="span" weight="semibold" color="accent">
        {part}
      </Text>
    ) : (
      part
    )
  );
}

// Left column of a device page: its folders, each opening to its lists, with topics still to make.
export default function FolderNav({ ctx, sel, openFolders, actions }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const { folders, config } = ctx;
  const index = useMemo(() => buildIndex(folders), [folders]);
  const isSearching = query.trim().length > 0;
  const results = useMemo(() => search(index, query), [index, query]);
  const flat = useMemo(() => [...results.places, ...results.topics], [results]);

  useEffect(() => setActive(0), [query]);
  // keep the row picked with the arrow keys in view
  useEffect(() => {
    listRef.current?.querySelector("[data-search-active]")?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const open = (e) => {
    if (e.kind === "folder") {
      actions.selectFolder(e.f);
      if (!openFolders.has(e.f)) actions.toggleFolder(e.f);
    } else if (e.kind === "topic") actions.openTopic(e.f, e.i, e.a, e.name);
    else {
      actions.selectItem(e.f, e.i);
      if (e.a >= 0) actions.chooseApp(e.a);
    }
    setQuery("");
  };

  const onKeyDown = (ev) => {
    if (ev.key === "ArrowDown" && flat.length) {
      ev.preventDefault();
      setActive((k) => (k + 1) % flat.length);
    } else if (ev.key === "ArrowUp" && flat.length) {
      ev.preventDefault();
      setActive((k) => (k - 1 + flat.length) % flat.length);
    } else if (ev.key === "Enter" && flat[active]) {
      ev.preventDefault();
      open(flat[active]);
    } else if (ev.key === "Escape") {
      setQuery("");
    }
  };

  const resultRow = (e, k) => {
    const KindIcon = KIND_ICON[e.kind];
    const isActive = k === active;
    return (
      <ListItem
        key={`${e.kind}-${e.f}-${e.i}-${e.a}-${k}`}
        label={<Marked name={e.name} tokens={results.tokens} />}
        description={e.path || undefined}
        startContent={<Icon icon={KindIcon} size="sm" color={e.kind === "topic" ? "secondary" : "accent"} />}
        isSelected={isActive}
        data-search-active={isActive ? "" : undefined}
        onClick={() => open(e)}
      />
    );
  };

  const itemsLabel = config.folderItemsLabel || "lists";
  const placesLabel = itemsLabel.includes(" and ") ? `Folders, ${itemsLabel}` : `Folders and ${itemsLabel}`;

  const visible = folders.map((F, f) => ({ F, f, items: F.items.map((x, i) => ({ x, i })) }));

  return (
    <VStack gap={3}>
      <HStack hAlign="between" vAlign="center" paddingInline={1}>
        <Text type="label">Folders</Text>
        <Text type="supporting" color="secondary">
          {folders.length}
        </Text>
      </HStack>
      <TextInput
        label={`Find a ${config.deviceLabel === "Console" ? "game or list" : "list"}`}
        isLabelHidden
        type="search"
        size="sm"
        placeholder={config.searchPlaceholder}
        startIcon="search"
        value={query}
        onChange={setQuery}
        onKeyDown={onKeyDown}
        hasClear
      />
      {isSearching && (
        <VStack gap={3} ref={listRef} data-search-results="">
          {flat.length === 0 ? (
            <EmptyState
              title="Nothing matches"
              description="Try fewer words or another spelling. Press Esc to clear."
              isCompact
            />
          ) : (
            <>
              <Text type="supporting" color="secondary">
                <Kbd keys="up" /> <Kbd keys="down" /> to move, <Kbd keys="enter" /> to open, <Kbd keys="esc" /> to clear
              </Text>
              {results.places.length > 0 && (
                <VStack gap={1}>
                  <Text type="label" color="secondary">
                    {placesLabel} · {results.places.length}
                  </Text>
                  <List density="compact" edge="flush">
                    {results.places.map((e, k) => resultRow(e, k))}
                  </List>
                </VStack>
              )}
              {results.topics.length > 0 && (
                <VStack gap={1}>
                  <Text type="label" color="secondary">
                    Topics · {results.topicTotal > results.topics.length ? `top ${results.topics.length} of ${results.topicTotal}` : results.topics.length}
                  </Text>
                  <List density="compact" edge="flush">
                    {results.topics.map((e, k) => resultRow(e, results.places.length + k))}
                  </List>
                </VStack>
              )}
            </>
          )}
        </VStack>
      )}
      {!isSearching && visible.map(({ F, f, items }) => (
        <Collapsible
          key={f}
          isOpen={openFolders.has(f)}
          onOpenChange={() => actions.toggleFolder(f)}
          chevronPosition="start"
          trigger={
            <HStack hAlign="between" vAlign="center" gap={2} width="100%">
              <Text weight="semibold" maxLines={1}>
                {F.f}
              </Text>
              <Badge variant={F.ph === 1 ? "red" : F.ph === 2 ? "orange" : F.ph === 3 ? "yellow" : "neutral"} label={`P${F.ph}`} />
            </HStack>
          }
        >
          <VStack gap={0} data-folder-items="">
            <List density="compact" edge="flush">
              <ListItem
                label={F.trend ? "All trends" : "Folder overview"}
                startContent={<Icon icon={Squares2X2Icon} size="sm" color="secondary" />}
                isSelected={sel.f === f && sel.i < 0}
                onClick={() => actions.selectFolder(f)}
              />
              {items.map(({ x, i }) => {
                const ItemIcon = svgIcon(config.icons, x.ic);
                return (
                  <ListItem
                    key={i}
                    label={x.n}
                    startContent={ItemIcon ? <Icon icon={ItemIcon} size="sm" color="accent" /> : undefined}
                    endContent={
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        {leftAll(ctx, F, x)}
                      </Text>
                    }
                    isSelected={sel.f === f && sel.i === i}
                    onClick={() => actions.selectItem(f, i)}
                  />
                );
              })}
            </List>
          </VStack>
        </Collapsible>
      ))}
    </VStack>
  );
}
