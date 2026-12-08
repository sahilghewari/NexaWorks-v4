import { permanentRedirect } from "next/navigation";

// The Intelligence Blueprint is no longer sold as a front-door engagement.
// Muster pricing (1-month free trial).
export default function BlueprintPage() {
  permanentRedirect("/pricing");
}
