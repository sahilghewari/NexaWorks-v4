import type { Metadata } from "next";
import Link from "next/link";
import IntegrationDirectory from "@/components/marketing/integrations/IntegrationDirectory";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import { pageMetadata } from "@/lib/og";
import "../muster-home.css";
import "@/components/marketing/muster-home/pro.css";

export const metadata: Metadata = pageMetadata({
  title: "Integrations: CRM, Billing, Support and Usage | Muster AI",
  description:
    "Every tool Muster AI connects to, by section: what each one brings in, which are ready now and which are coming soon.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <div className="mh mh-pro pg">
      <div className="pg-wrap">
        <h1>Connect the tools you already run.</h1>
        <p className="pg-lede">
          Muster reads your customer data and leaves your records alone unless you turn on CRM updates. No connector yet
          for your tool? Start with a CSV.
        </p>
        <IntegrationDirectory />
        <div className="pg-end">
          <p>Need a tool that is not ready yet? Tell us and we will let you know where it stands.</p>
          <Link {...BOOK_DEMO_LINK} className="mh-btn mh-btn-violet">
            Book a 15-min call
          </Link>
        </div>
      </div>
    </div>
  );
}
