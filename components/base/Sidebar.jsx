import { PHASE_COLORS, leftAll, leftOne } from "@/lib/bases/logic";
import Icon from "./Icon";

// Left column: device tabs, model picker (if any) and the folder tree.
export default function Sidebar({ ctx, cur, sel, open, expanded, query, modelId, actions }) {
  const { config, all, deviceName } = ctx;
  const folders = all[cur].folders;
  const q = query.trim().toLowerCase();
  const models = config.models?.[deviceName];

  const tree = folders
    .map((F, f) => {
      const items = F.items.map((x, i) => ({ x, i })).filter((o) => !q || o.x.n.toLowerCase().includes(q));
      if (q && !items.length) return null;
      const isOpen = Boolean(q) || open.has(f);
      return (
        <div key={f}>
          <button className={`fold ${isOpen ? "open" : ""}`} onClick={() => actions.toggleFolder(f)}>
            <span className="ar">›</span>
            <span className="nm">{F.f}</span>
            <span className="ph" style={{ background: PHASE_COLORS[F.ph] }}>
              P{F.ph}
            </span>
          </button>
          {isOpen && (
            <div className="items">
              {items.map(({ x, i }) => (
                <SidebarItem
                  key={i}
                  ctx={ctx}
                  folder={F}
                  f={f}
                  i={i}
                  item={x}
                  sel={sel}
                  isExpanded={
                    Boolean(x.apps) &&
                    (expanded.has(`${f}-${i}`) || (Boolean(q) && x.apps.some((a) => a.n.toLowerCase().includes(q))))
                  }
                  actions={actions}
                />
              ))}
            </div>
          )}
        </div>
      );
    })
    .filter(Boolean);

  return (
    <nav>
      <div className="devs">
        {all.map((D, di) => (
          <button
            key={D.d}
            className={`dv ${D.d === "Trending" ? "hot" : D.d === "Updates" ? "upd" : ""} ${di === cur ? "on" : ""}`}
            onClick={() => actions.selectDevice(di)}
          >
            {D.d}
          </button>
        ))}
      </div>
      {all[cur].note && <div className="dvnote">{all[cur].note}</div>}
      {models && (
        <>
          <div className="mlab">Model</div>
          <div className="mdl">
            {models.list.map(([id, label]) => (
              <button
                key={id}
                className={`mc ${(modelId || "All") === id ? "on" : ""}`}
                onClick={() => actions.setModel(id)}
              >
                {id === "All" ? label : label.replace(/^(iPhone|Apple Watch) /, "")}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="root">
        {deviceName} · {folders.length} folder{folders.length > 1 ? "s" : ""}
      </div>
      {tree.length ? tree : <div className="empty">Nothing matches. Clear the search.</div>}
    </nav>
  );
}

function SidebarItem({ ctx, folder, f, i, item, sel, isExpanded, actions }) {
  const key = `${f}-${i}`;
  const isMe = sel.f === f && sel.i === i;
  return (
    <>
      <div className="row">
        <button
          className={`tw ${item.apps ? "" : "none"} ${isExpanded ? "open" : ""}`}
          aria-label="Show or hide apps"
          onClick={() => actions.toggleApps(key)}
        >
          ›
        </button>
        <button
          className={`it ${isMe && sel.a < 0 ? "on" : isMe ? "par" : ""}`}
          onClick={() => actions.selectItem(f, i)}
        >
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Icon icons={ctx.config.icons} name={item.ic} />
            {item.n}
          </span>
          <span className="c" title="Topics still to make">
            {leftAll(ctx, folder, item)}
          </span>
        </button>
      </div>
      {isExpanded && (
        <div className="sub2">
          {item.apps.map((app, ai) => (
            <button
              key={ai}
              className={`it ${isMe && sel.a === ai ? "on" : ""}`}
              onClick={() => actions.selectItem(f, i, ai)}
            >
              <span>{app.n}</span>
              <span className="c" title="Topics still to make">
                {leftOne(ctx, folder, item, ai)}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
