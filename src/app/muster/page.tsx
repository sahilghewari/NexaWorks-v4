import { permanentRedirect } from "next/navigation";

// The old standalone Muster landing page (free 2-month pilot offer) is retired. The homepage is
// the one Muster landing page, so this URL sends visitors there.
export default function MusterPage() {
  permanentRedirect("/");
}
