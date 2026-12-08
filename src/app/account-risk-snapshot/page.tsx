import { permanentRedirect } from "next/navigation";

// The free Account Risk Snapshot was retired on 13 October 2026 and replaced
// by the Muster pricing (1-month free trial).
export default function AccountRiskSnapshotPage() {
  permanentRedirect("/pricing");
}
