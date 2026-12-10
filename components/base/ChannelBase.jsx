"use client";

import "./base.css";
import { useMemo, useRef, useState } from "react";
import { BASE_CONFIGS } from "@/lib/bases/configs";
import { currentModel, firstApp, isTrendTab, mergeCustomTopics } from "@/lib/bases/logic";
import { useBaseSync } from "@/lib/bases/useBaseSync";
import BaseHeader from "./BaseHeader";
import FolderView from "./FolderView";
import ItemView from "./ItemView";
import Sidebar from "./Sidebar";
import TrendView from "./TrendView";

const toggled = (set, value) => {
  const next = new Set(set);
  next.has(value) ? next.delete(value) : next.add(value);
  return next;
};

/**
 * One channel's topic base: device tabs and a folder tree on the left, the
 * selected folder, item or trending overview on the right.
 */
export default function ChannelBase({ slug, topics }) {
  const config = BASE_CONFIGS[slug];
  const { statuses, setStatus, customTopics, badge } = useBaseSync({
    channel: slug,
    storageKey: config.storageKey,
  });
  const all = useMemo(() => mergeCustomTopics(topics, customTopics), [topics, customTopics]);

  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(() => new Set([0]));
  const [expanded, setExpanded] = useState(() => new Set(["0-0"]));
  const [sel, setSel] = useState({ f: 0, i: 0, a: -1 });
  const [tab, setTab] = useState("todo");
  const [query, setQuery] = useState("");
  const [modelByDevice, setModelByDevice] = useState({});
  const mainRef = useRef(null);
  const scrollTop = () => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  };

  const device = all[cur];
  const folders = device.folders;
  const model = currentModel(config, device.d, modelByDevice[device.d]);
  const ctx = { config, all, folders, deviceName: device.d, model, st: statuses };

  // Joy Studio Plus opens the first list when an item has no list of its own
  let current = sel;
  const selItem = sel.i >= 0 ? folders[sel.f]?.items[sel.i] : null;
  if (config.forceFirstApp && selItem?.apps && !selItem.p && sel.a < 0) current = { ...sel, a: 0 };

  const actions = {
    selectDevice(di) {
      setCur(di);
      setOpen(new Set([0]));
      setExpanded(new Set());
      setSel({ f: 0, i: isTrendTab(config, all[di].d) ? -1 : 0, a: -1 });
      setTab("todo");
      scrollTop();
    },
    setModel(id) {
      setModelByDevice((m) => ({ ...m, [device.d]: id }));
      setTab("todo");
    },
    toggleApps(key) {
      setExpanded((x) => toggled(x, key));
    },
    toggleFolder(f) {
      setOpen((x) => toggled(x, f));
      setSel({ f, i: -1, a: -1 });
    },
    selectFolder(f) {
      setSel({ f, i: -1, a: -1 });
    },
    selectItem(f, i, a = null) {
      const item = folders[f].items[i];
      if (item.link) return actions.goLink(item.link);
      setTab("todo");
      if (item.apps && a === null) setExpanded((x) => new Set(x).add(`${f}-${i}`));
      setSel({ f, i, a: a !== null ? a : firstApp(config, item) });
      scrollTop();
    },
    openCard(f, i) {
      const item = folders[f].items[i];
      setSel({ f, i, a: firstApp(config, item) });
      setOpen((x) => new Set(x).add(f));
      setExpanded((x) => new Set(x).add(`${f}-${i}`));
    },
    goLink([d, lf, li]) {
      const L = all[d].folders[lf].items[li];
      setCur(d);
      setOpen(new Set([lf]));
      setExpanded(new Set([`${lf}-${li}`]));
      setSel({ f: lf, i: li, a: L.apps && !L.p ? 0 : -1 });
      setTab("todo");
      scrollTop();
    },
    chooseApp(a) {
      setSel((s) => ({ ...s, a }));
      setTab("todo");
    },
    setTab,
    setStatus,
  };

  let view;
  if (isTrendTab(config, device.d) && current.i < 0) {
    view = <TrendView ctx={ctx} actions={actions} />;
  } else if (current.i < 0) {
    view = <FolderView ctx={ctx} f={current.f} actions={actions} />;
  } else {
    view = <ItemView ctx={ctx} sel={current} tab={tab} actions={actions} />;
  }

  return (
    <div className="base" data-channel={slug} style={config.theme}>
      <BaseHeader
        config={config}
        deviceName={device.d}
        badge={badge}
        query={query}
        onQuery={setQuery}
      />
      <div className="app">
        <Sidebar
          ctx={ctx}
          cur={cur}
          sel={current}
          open={open}
          expanded={expanded}
          query={query}
          modelId={modelByDevice[device.d]}
          actions={actions}
        />
        <main ref={mainRef}>{view}</main>
      </div>
      <p className="note" style={{ padding: "0 24px 16px" }}>
        {config.note}
      </p>
    </div>
  );
}
