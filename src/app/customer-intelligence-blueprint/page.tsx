import { permanentRedirect } from "next/navigation";

// The Intelligence Blueprint is no longer sold as a front-door engagement.
// Muster pricing (14-day free trial).
export default function BlueprintPage() {
  permanentRedirect("/pricing");
}
