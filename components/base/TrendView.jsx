import { isRowDone, trendRows } from "@/lib/bases/logic";
import Icon from "./Icon";

// Trending (and Updates) tab: one card per trend with heat, why it matters and its first topics.
export default function TrendView({ ctx, actions }) {
  const { config, all, folders, deviceName, st } = ctx;
  const isUpdates = deviceName === "Updates";

  return (
    <>
      <div className="thead">
        <div className="crumb">
          {config.name} / {deviceName}
        </div>
        <h2>{isUpdates ? "What's live and what's coming" : "What's hot right now"}</h2>
        <p className="src">
          {all.find((d) => d.d === deviceName).note || ""} Tap a card to open its full list. Ask Claude to update
          trending for fresh trends.
        </p>
      </div>
      <div className="tgrid">
        {folders[0].items.map((x, i) => {
          const rows = trendRows(all, deviceName, x);
          const left = rows.filter((r) => !isRowDone(r, st)).length;
          return (
            <button
              key={i}
              className={`tc ${x.today ? "top" : ""}`}
              onClick={() => (x.link ? actions.goLink(x.link) : actions.openCard(0, i))}
            >
              {x.today && <span className="today">Make today</span>}
              <div className="tchead">
                <div className="tbig">
                  <Icon icons={config.icons} name={x.ic} className={`a-${x.ic}`} />
                </div>
                <div>
                  <h3>{x.n}</h3>
                  <div className="tmeta">
                    {x.dev || ""} · {isUpdates ? "" : "since "}
                    {x.since || ""}
                  </div>
                </div>
              </div>
              <div className="tfoot">
                <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  Heat{" "}
                  <span className="heat">
                    {[1, 2, 3, 4, 5].map((k) => (
                      <i key={k} className={k <= x.heat ? "on" : ""} style={{ height: 4 + k * 2.4 }} />
                    ))}
                  </span>
                </span>
                <span>
                  {x.c} on the channel · {left} to make
                </span>
              </div>
              <p className="why">{x.why || ""}</p>
              <ol className="tl">
                {rows.slice(0, 4).map((r, k) => (
                  <li key={k} className={isRowDone(r, st) ? "dn" : ""}>
                    {r.o.t}
                  </li>
                ))}
              </ol>
              {rows.length > 4 && <div className="tmeta">+{rows.length - 4} more inside</div>}
            </button>
          );
        })}
      </div>
    </>
  );
}
