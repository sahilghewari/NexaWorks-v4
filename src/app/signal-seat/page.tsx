import { permanentRedirect } from "next/navigation";

// Signal Seat was the earlier single-seat offer. Muster AI is now the one product,
// so the old URL sends visitors to Muster pricing (1-month free trial).
export default function SignalSeatPage() {
  permanentRedirect("/pricing");
}
