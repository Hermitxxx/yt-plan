"use client";

import { useEffect, useMemo, useState } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Layout, LayoutContent, LayoutPanel } from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { Selector } from "@astryxdesign/core/Selector";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { BASE_CONFIGS } from "@/lib/bases/configs";
import { currentModel, firstApp, isTrendTab, mergeCustomTopics, rowsOf } from "@/lib/bases/logic";
import { useBaseSync } from "@/lib/bases/useBaseSync";
import { TREND_SOURCE, placeTrends, trendDeviceIndex } from "@/lib/bases/trends";
import { Reveal } from "./motion";
import FolderNav from "./FolderNav";
import dynamic from "next/dynamic";
import PageHeader from "./PageHeader";
import SyncBadge from "./SyncBadge";

// Lazy loaded: a page shows one of these at a time, so each downloads only when first needed.
const FolderPanel = dynamic(() => import("./FolderPanel"));
const ItemPanel = dynamic(() => import("./ItemPanel"));
const TrendBoard = dynamic(() => import("./TrendBoard"));

/** Totals over one device's researched lists, with saved statuses applied. */
function deviceTotals(device, st) {
  let total = 0;
  let done = 0;
  let inProgress = 0;
  let dropped = 0;
  {
    for (const folder of device.folders) {
      for (const item of folder.items) {
        [-1, ...(item.apps || []).map((_, a) => a)].forEach((a) => {
          const x = a >= 0 ? item.apps[a] : item;
          rowsOf(x.p || [], `${item.sk || device.d}/${item.n}${a >= 0 ? ">" + x.n : ""}`).forEach((r) => {
            total++;
            if (r.up || st[r.key] === "Done") done++;
            else if (st[r.key] === "In progress") inProgress++;
            else if (st[r.key] === "Dropped") dropped++;
          });
        });
      }
    }
  }
  return { total, done, inProgress, dropped, left: total - done - dropped };
}

/**
 * What a device opens on: a trend tab's cards; else its Trending folder when something
 * trends there, or its first list when the Trending folder is empty.
 */
function initialSelection(config, all, d) {
  const device = all[d];
  if (isTrendTab(config, device.d)) return { f: 0, i: -1, a: -1 };
  const first = device.folders[0];
  if (first?.trend && !first.items.length && device.folders[1]?.items.length) return { f: 1, i: 0, a: -1 };
  if (first?.trend) return { f: 0, i: -1, a: -1 };
  return { f: 0, i: 0, a: -1 };
}

/** Where a "Go to topic" link points (?item=&app=&topic=), or null when it names no list on this tab. */
function targetSelection(device, target) {
  if (!target?.item) return null;
  for (const [f, folder] of device.folders.entries()) {
    const i = folder.items.findIndex((x) => x.n === target.item);
    if (i < 0) continue;
    const a = target.app ? (folder.items[i].apps || []).findIndex((x) => x.n === target.app) : -1;
    return { f, i, a };
  }
  return null;
}

// One device of a channel (picked in the sidebar): its folders on the left, the open list on the right.
export default function ChannelWorkspace({ slug, lane, topics, initialTab, initialTarget }) {
  const config = BASE_CONFIGS[slug];
  const { statuses, setStatus, customTopics, badge } = useBaseSync({
    channel: slug,
    storageKey: config.storageKey,
  });
  // trend cards are kept under one "Trending" list in the data and shown inside each device
  const all = useMemo(() => placeTrends(mergeCustomTopics(topics, customTopics), config), [topics, customTopics, config]);

  // old links (?tab=Trending, Made today) open the device whose Trending folder has the card
  let startIndex = all.findIndex((d) => d.d === initialTab);
  if (startIndex < 0 && initialTab === TREND_SOURCE) startIndex = trendDeviceIndex(all, initialTarget?.item, initialTarget?.topic);
  const startDevice = Math.max(0, startIndex);
  // and the address then names that device, so the sidebar marks it
  useEffect(() => {
    if (initialTab !== TREND_SOURCE || !all[startDevice]) return;
    const params = new URLSearchParams(window.location.search);
    params.set("tab", all[startDevice].d);
    window.history.replaceState(null, "", `?${params}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [cur, setCur] = useState(startDevice);
  const [target] = useState(() => targetSelection(all[startDevice], initialTarget));
  const [sel, setSel] = useState(() => target || initialSelection(config, all, startDevice));
  const [openFolders, setOpenFolders] = useState(() => new Set([target?.f ?? initialSelection(config, all, startDevice).f]));
  const [filter, setFilter] = useState(() => (target && initialTarget?.topic ? "all" : "todo"));
  // a topic picked in the folder search (or opened from a link): its list opens filtered to that title
  const [topicQuery, setTopicQuery] = useState(() => (target && initialTarget?.topic) || "");
  const [modelByDevice, setModelByDevice] = useState({});
  // Responsive contract: from 900px up the folders sit beside the topics;
  // below that they stack, folders first, so each gets the full width.
  const isNarrow = useMediaQuery("(max-width: 900px)");

  const device = all[cur];
  const folders = device.folders;
  const model = currentModel(config, device.d, modelByDevice[device.d]);
  const ctx = { config, all, folders, deviceName: device.d, model, st: statuses };
  const totals = useMemo(() => deviceTotals(device, statuses), [device, statuses]);

  // Joy Studio Plus opens the first list when an item has no list of its own
  let current = sel;
  const selItem = sel.i >= 0 ? folders[sel.f]?.items[sel.i] : null;
  if (config.forceFirstApp && selItem?.apps && !selItem.p && sel.a < 0) current = { ...sel, a: 0 };

  const scrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const actions = {
    selectDevice(di) {
      setTopicQuery("");
      setCur(di);
      const first = initialSelection(config, all, di);
      setSel(first);
      setOpenFolders(new Set([first.f]));
      setFilter("todo");
    },
    toggleFolder(f) {
      setOpenFolders((x) => {
        const next = new Set(x);
        next.has(f) ? next.delete(f) : next.add(f);
        return next;
      });
    },
    selectFolder(f) {
      setTopicQuery("");
      setSel({ f, i: -1, a: -1 });
      scrollUp();
    },
    selectItem(f, i) {
      setTopicQuery("");
      const item = folders[f].items[i];
      if (item.link) return actions.goLink(item.link);
      setSel({ f, i, a: firstApp(config, item) });
      setOpenFolders((x) => new Set(x).add(f));
      setFilter("todo");
      scrollUp();
    },
    goLink([d, lf, li]) {
      setTopicQuery("");
      const L = all[d].folders[lf].items[li];
      // keep the address and the sidebar on the device we jump to
      if (d !== cur) window.history.replaceState(null, "", `?tab=${encodeURIComponent(all[d].d)}`);
      setCur(d);
      setOpenFolders(new Set([lf]));
      setSel({ f: lf, i: li, a: L.apps && !L.p ? 0 : -1 });
      setFilter("todo");
      scrollUp();
    },
    chooseApp(a) {
      setSel((s) => ({ ...s, a }));
      setFilter("todo");
      setTopicQuery("");
    },
    openTopic(f, i, a, title) {
      const item = folders[f].items[i];
      setSel({ f, i, a: item.apps ? a : -1 });
      setOpenFolders((x) => new Set(x).add(f));
      setFilter("all");
      setTopicQuery(title);
      scrollUp();
    },
    setFilter,
    setStatus,
  };

  const trendTab = isTrendTab(config, device.d);
  const panelKey = `${cur}-${current.f}-${current.i}-${current.a}-${model?.id || ""}-${topicQuery}`;

  const splitView = !(trendTab && current.i < 0) && !isNarrow;
  // a device's Trending folder opens on its cards, beside the folder list
  const folderBody = (f) =>
    folders[f]?.trend ? (
      <TrendBoard key={panelKey} ctx={ctx} f={f} actions={actions} />
    ) : (
      <FolderPanel key={panelKey} ctx={ctx} f={f} actions={actions} />
    );

  return (
    // On desktop the split view fills the window: header fixed, folders and topics each scroll on their own.
    <Reveal gap={6} {...(splitView ? { "data-fill-page": "" } : {})}>
      <PageHeader
        eyebrow={config.name}
        isEyebrowAccent
        title={device.d}
        description={
          trendTab
            ? `${folders[0]?.items.length || 0} trends right now`
            : [
                `${folders.length} folder${folders.length === 1 ? "" : "s"}`,
                `${totals.total} researched topics`,
                `${totals.done} done`,
                `${totals.inProgress} in progress`,
                totals.dropped ? `${totals.dropped} dropped` : null,
                `${totals.left} to make`,
              ]
                .filter(Boolean)
                .join(" · ")
        }
        end={
          <HStack gap={3} vAlign="end" wrap="wrap">
            {config.models?.[device.d] && (
              <Selector
                label="Model"
                size="sm"
                width={220}
                value={modelByDevice[device.d] || "All"}
                onChange={(v) => {
                  setModelByDevice((m) => ({ ...m, [device.d]: v }));
                  setFilter("todo");
                }}
                options={config.models[device.d].list.map(([id, label]) => ({ value: id, label }))}
              />
            )}
            <SyncBadge state={badge} />
          </HStack>
        }
      />

      {trendTab && current.i < 0 ? (
        <TrendBoard key={panelKey} ctx={ctx} actions={actions} />
      ) : (
        isNarrow ? (
          <VStack gap={6}>
            <FolderNav ctx={ctx} sel={current} openFolders={openFolders} actions={actions} />
            {current.i < 0 ? (
              folderBody(current.f)
            ) : (
              <ItemPanel key={panelKey} ctx={ctx} sel={current} filter={filter} initialQuery={topicQuery} actions={actions} />
            )}
          </VStack>
        ) : (
          <VStack gap={0} data-fill-pane="" data-lenis-prevent="">
            <Layout
              height="fill"
              start={
                <LayoutPanel width={320} label="Folders" hasDivider>
                  <FolderNav ctx={ctx} sel={current} openFolders={openFolders} actions={actions} />
                </LayoutPanel>
              }
              content={
                <LayoutContent label="Topics">
                  {current.i < 0 ? (
                    folderBody(current.f)
                  ) : (
                    <ItemPanel key={panelKey} ctx={ctx} sel={current} filter={filter} initialQuery={topicQuery} actions={actions} />
                  )}
                </LayoutContent>
              }
            />
          </VStack>
        )
      )}

    </Reveal>
  );
}
