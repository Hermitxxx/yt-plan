import { Badge } from "@astryxdesign/core/Badge";

const STATES = {
  connecting: ["info", "Connecting"],
  synced: ["success", "Live sync"],
  saving: ["info", "Saving"],
  offline: ["warning", "Offline, saved on this device"],
  failed: ["error", "Save failed"],
};

// Shows whether statuses are in step with the team's database.
export default function SyncBadge({ state }) {
  const [variant, label] = STATES[state] || STATES.connecting;
  return <Badge variant={variant} label={label} />;
}
