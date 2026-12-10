import { isTrendTab, itemRows, leftOne, topicGroups } from "@/lib/bases/logic";
import { Fact } from "./FolderView";
import TopicRow from "./TopicRow";

// An item (account, game, model list...) or one of its apps: its topic list with To do / Done tabs.
export default function ItemView({ ctx, sel, tab, actions }) {
  const { config, folders, deviceName, model } = ctx;
  const F = folders[sel.f];
  const it = F.items[sel.i];
  const a = it.apps ? sel.a : -1;
  const x = a >= 0 ? it.apps[a] : it;
  const groups = topicGroups(config, F, it, a);
  const rows = itemRows(ctx, F, it, a);
  const n = rows.length;
  const done = rows.filter((r) => r.status === "Done").length;
  const shown = rows.filter((r) => (tab === "done" ? r.status === "Done" : r.status !== "Done"));
  const selfChip = config.selfChip(it);

  let lastGroup = null;
  const list = shown.map((r, k) => {
    const showGroup = r.group && r.group !== lastGroup;
    if (showGroup) lastGroup = r.group;
    return (
      <TopicRow
        key={`${r.key}|${k}`}
        row={r}
        number={k + 1}
        group={showGroup ? r.group : null}
        ranked={config.rankedSearch}
        onStatus={actions.setStatus}
      />
    );
  });

  const emptyText =
    n === 0 && config.emptyListText
      ? config.emptyListText
      : tab === "done"
        ? "Nothing done yet."
        : "Everything here is done.";

  return (
    <>
      <div className="crumb">
        {config.name} / <button onClick={() => actions.selectFolder(sel.f)}>{F.f}</button>
        {a >= 0 && (
          <>
            {" / "}
            <button onClick={() => actions.chooseApp(-1)}>{it.n}</button>
          </>
        )}
      </div>
      <h2>{x.n}</h2>
      {model && <div className="mpill">Model view: {model.label}. Status here is saved for this model only.</div>}

      {it.apps && (
        <div className="apps">
          <h3>{config.appsHeading(F, it)}</h3>
          <div className="chips">
            {selfChip && (
              <button className={`chip ${a < 0 ? "on" : ""}`} onClick={() => actions.chooseApp(-1)}>
                {selfChip}
                <small>{leftOne(ctx, F, it, -1)}</small>
              </button>
            )}
            {it.apps.map((p, pi) => (
              <button key={pi} className={`chip ${a === pi ? "on" : ""}`} onClick={() => actions.chooseApp(pi)}>
                {p.n}
                <small>{leftOne(ctx, F, it, pi)}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="facts">
        <Fact value={n} label="problem topics" />
        <Fact value={done} label="done" />
        <Fact value={n - done} label="still to make" />
        <Fact
          value={x.c}
          label={isTrendTab(config, deviceName) ? "videos already on the channel" : `${deviceName} videos on the channel`}
        />
      </div>
      <p className="src">{config.sourceText(deviceName, x)}</p>

      {config.noListText && !groups.length ? (
        <div className="empty">{config.noListText}</div>
      ) : (
        <>
          <div className="tabs">
            <button className={`tab ${tab === "todo" ? "on" : ""}`} onClick={() => actions.setTab("todo")}>
              To do ({n - done})
            </button>
            <button className={`tab dn ${tab === "done" ? "on" : ""}`} onClick={() => actions.setTab("done")}>
              Done ({done})
            </button>
          </div>
          <div className="plist">
            {list.length ? (
              list
            ) : (
              <div className="empty" style={{ padding: 18 }}>
                {emptyText}
              </div>
            )}
          </div>
        </>
      )}

      {x.ex?.length > 0 && (
        <div className="done" style={{ marginTop: 16 }}>
          <h3>Already on the channel, for example</h3>
          <ul>
            {x.ex.map((e, k) => (
              <li key={k}>{e}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
