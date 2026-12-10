import { madeCount } from "@/lib/bases/logic";

// A folder: a few totals and one card per item with its progress.
export default function FolderView({ ctx, f, actions }) {
  const { config, folders, deviceName } = ctx;
  const F = folders[f];
  const total = F.items.reduce((sum, x) => sum + x.c, 0);
  const zero = F.items.filter((x) => !x.c).length;

  return (
    <>
      <div className="crumb">
        {config.name} / {F.f}
      </div>
      <h2>{F.f}</h2>
      <div className="facts">
        <Fact value={F.items.length} label={config.folderItemsLabel} />
        <Fact value={total} label="videos already on the channel" />
        <Fact value={zero} label="with no video yet" />
        <Fact value={`Phase ${F.ph}`} label="in the work order" />
      </div>
      <div className="grid">
        {F.items.map((x, i) => {
          const [done, count] = madeCount(ctx, F, x);
          return (
            <button key={i} className="card" onClick={() => actions.openCard(f, i)}>
              <b>{x.n}</b>
              <span>
                {x.c} {deviceName} videos · {done} of {count} topics done
              </span>
              <div className="meter">
                <i style={{ width: `${count ? (done / count) * 100 : 0}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Fact({ value, label }) {
  return (
    <div className="fact">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}
