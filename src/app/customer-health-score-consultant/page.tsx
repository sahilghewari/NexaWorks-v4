import { permanentRedirect } from "next/navigation";

// This consulting page sold the retired Blueprint / Pilot ladder. The live
// offer is now Muster pricing (1-month free trial).
export default function CustomerHealthScoreConsultantPage() {
  permanentRedirect("/pricing");
}
