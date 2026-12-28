import type { Metadata } from "next";
import { pageMetadata } from "@/lib/og";
import { FaqSection } from "@/components/marketing/seo/parts";
import SuccessPlan from "./SuccessPlan";
import "./success-plan.css";

export const metadata: Metadata = {
  // Hidden until the AI backend is switched on: not linked, not in the sitemap, not indexed.
  robots: { index: false, follow: false },
  ...pageMetadata({
    title: "Free Success Plan Builder: From Call Transcript to Plan | Muster AI",
    description:
      "Paste a customer call and get a success plan with goals, owners, dates, risks and the questions you forgot to ask. Free, no signup, and you can edit it on the page.",
    path: "/tools/success-plan",
  }),
};

const FAQS = [
  {
    q: "What do I need to paste?",
    a: "A transcript or your own notes from a kickoff, onboarding or review call. Text from Zoom, Google Meet, Teams, Gong or Fathom all works. The more the customer says about goals, numbers and dates, the better the plan.",
  },
  {
    q: "Can I trust what is in the plan?",
    a: "Each outcome and next step is labelled “From the call” or “Suggested”. For items from the call you can open the exact words behind them, and we check that those words are really in your transcript. Read it through before you send it: AI can still miss or misread things.",
  },
  {
    q: "What happens to my transcript?",
    a: "Muster does not save it. It goes to Anthropic, our AI provider, to write the plan. Anthropic may keep it for up to 30 days for safety checks and does not use it to train its models. The plan stays in your browser tab and is gone when you close it. Only paste calls you are allowed to share.",
  },
  {
    q: "What if something was never said on the call?",
    a: "The plan says so. A missing date shows as “No date yet”, and the gap becomes a question for your next call.",
  },
  {
    q: "Do I need to sign up?",
    a: "No. There is no form and no email needed.",
  },
];

export default function SuccessPlanPage() {
  return (
    <main className="sx">
      <section className="sx-hero sp-hero">
        <div className="sx-wrap">
          <p className="sx-eyebrow">Free tool · No signup</p>
          <h1>Turn a customer call into a success plan.</h1>
          <p className="sx-lede">
            Paste the transcript. Get the goal, who owns what, what could go wrong, and the questions nobody asked. Then
            edit it and send it.
          </p>
        </div>
      </section>
      <SuccessPlan />
      <FaqSection faqs={FAQS} />
    </main>
  );
}
