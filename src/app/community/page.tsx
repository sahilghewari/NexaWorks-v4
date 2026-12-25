import { pageMetadata } from "@/lib/og";
import CommunityForm from "./CommunityForm";
import WhatsAppIcon from "./WhatsAppIcon";
import "./community.css";

export const metadata = pageMetadata({
  title: "Community",
  description: "Apply to join the Muster AI community for customer success leaders and CSMs.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <main className="cm-page">
      <div className="cm-wrap">
        <p className="cm-eyebrow">Muster community</p>
        <h1>
          Where customer success people <em>compare notes.</em>
        </h1>
        <p className="cm-sub">
          A small, invite-only group for CS leaders and CSMs. Tell us a little about you and we will review your
          application.
        </p>
        <p className="cm-wa-note">
          <span className="cm-wa-badge">
            <WhatsAppIcon size={18} />
          </span>
          Once approved, we will add you to our private WhatsApp group.
        </p>
        <CommunityForm />
      </div>
    </main>
  );
}
