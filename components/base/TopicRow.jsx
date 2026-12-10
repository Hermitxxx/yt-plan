import { Fragment } from "react";
import { RANK_LABELS, STATUSES, STATUS_COLORS } from "@/lib/bases/logic";

// One topic: number, title with tags, and its status picker (or a red Done badge once uploaded).
export default function TopicRow({ row, number, group, ranked, onStatus }) {
  const { o, title, uploaded, up, status, key } = row;
  const rowClass = ["pr", up ? "up" : status === "Done" ? "isdone" : "", ranked && o.r === "W" ? "low" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Fragment>
      {group && <div className="grp">{group}</div>}
      <div className={rowClass}>
        <span className="no">{number}.</span>
        <span className="tt">
          {title}
          {ranked && o.r && (
            <span className={`rt ${o.r}`} title={o.q ? `People type: ${o.q}` : "No matching YouTube searches found"}>
              {RANK_LABELS[o.r]}
            </span>
          )}
          {o.v && <span className="vol">{o.v}</span>}
          {up && (
            <span className="ut">
              Already uploaded: {uploaded[0]}
              {uploaded.length > 1 && ` (+${uploaded.length - 1} more)`}
            </span>
          )}
        </span>
        {up ? (
          <span className="upb" title="Already uploaded">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M3 8.5l3.2 3L13 4.5" />
            </svg>
            Done
          </span>
        ) : (
          <select
            className="stsel"
            aria-label="Status"
            style={{ background: STATUS_COLORS[status] }}
            value={status}
            onChange={(e) => onStatus(key, e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </div>
    </Fragment>
  );
}
