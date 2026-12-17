import { ChevronDown } from "lucide-react";
import RoiCalculator from "./RoiCalculator";
import "./roi.css";
import { OG_IMAGES } from "@/lib/og";

const TITLE = "Customer Success ROI Calculator | Muster AI";
const DESCRIPTION =
  "Test your own assumptions: what keeping more renewals and handing CSMs hours back could be worth, against what Muster costs. Every number is yours to change.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/roi-calculator" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/roi-calculator", images: OG_IMAGES },
};

const FAQS = [
  {
    q: "How is the return worked out?",
    a: "Two gains, minus the cost. Revenue you could keep is your accounts × average revenue × churn rate × the share of churn you assume Muster helps prevent. CSM time back is your CSMs × their yearly cost × the share of a 40-hour week Muster saves. Then we take off the price of the Muster plan your account count needs. Open “Show the working” to see each step with your numbers.",
  },
  {
    q: "Where do the Conservative, Expected and Strong numbers come from?",
    a: "They are starting points, not promises: 10%, 20% or 30% of churn prevented, and 4, 8 or 12 hours saved per CSM each week. Every team is different, so change them to match what you believe. A free trial on your own accounts is the honest way to check them.",
  },
  {
    q: "Which Muster plan does it use?",
    a: "The one your account count needs: Starter ($49 a month) up to 20 accounts, Growth ($99 a month) up to 50, Pro ($625 a month) up to 500. Starter includes 5 users, Growth 10 and Pro 20, and each extra user is $20 a month. Above 500 accounts you would be on Enterprise, which is priced with you, so the calculator shows the gain without a cost.",
  },
  {
    q: "Can I share this with my manager?",
    a: "Yes. “Copy link with my numbers” gives you a link that opens the calculator with your inputs filled in, and “Save as PDF” prints a clean one-page summary.",
  },
  {
    q: "Is my data stored?",
    a: "No. The calculator runs in your browser. Your numbers only leave it if you copy the link and send it to someone.",
  },
];

export default function RoiCalculatorPage() {
  return (
    <div className="roi">
      <section className="roi-hero" aria-labelledby="roi-title">
        <p className="roi-eyebrow">ROI calculator</p>
        <h1 id="roi-title">What is Muster worth to your team?</h1>
        <p className="roi-sub">
          Enter five numbers about your team and pick what you assume Muster changes. We take off what it costs and
          show what that would be worth. These are your assumptions, not results we promise.
        </p>
      </section>

      <section className="roi-main" aria-label="Calculator">
        <RoiCalculator />
      </section>

      <section className="roi-faq" aria-labelledby="roi-faq-title">
        <h2 id="roi-faq-title">How the calculator works</h2>
        <div className="roi-faq-list">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
