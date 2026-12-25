import { pageMetadata } from "@/lib/og";
import type { Metadata } from "next";
import Link from "next/link";
import LegalShell, { type LegalSection } from "@/components/marketing/legal/LegalShell";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms for using Muster AI, the revenue retention assistant for CS teams by NexaWorks Technologies: plans, billing, your data, AI drafts and liability.",
  path: "/terms",
});

const UPDATED = "December 12, 2026";

const SECTIONS: LegalSection[] = [
  {
    h: "The Services",
    clauses: [
      {
        h: "What Muster is",
        p: [
          "Muster is a software-as-a-service product for customer success teams (the “Services”). It connects to the tools you choose, such as your CRM, billing, support desk, product analytics, email and calendar, watches your customer accounts, flags renewal and churn risk, explains why, and drafts follow-up work for your team to review.",
          "We may improve, change or add features over time. If we remove a feature that is central to your plan, we will tell you in advance.",
        ],
      },
      {
        h: "Accounts and users",
        p: [
          "You need a workspace to use Muster. The person who creates it is its first admin and can invite other users. You are responsible for everything done under your workspace, for keeping sign-in details private and for telling us straight away at hello@nexaworks.tech if you think someone has gained access without permission.",
          "Each user must be a named person. Sharing one login between several people is not allowed. Viewer seats are free and can only read.",
        ],
      },
      {
        h: "AI output and human approval",
        p: [
          "Muster uses AI models to read signals, summarise accounts and draft messages, plans and reports. AI output can be wrong or incomplete, so it is a starting point for your team, not a final decision.",
          "Every customer-facing email starts as a draft that a person on your team approves. Auto-send is off by default; on plans where it is offered, only an admin can switch it on, and every message sent that way is logged. Messages about pricing, legal, security, cancellation or complaints always go to a person. You are responsible for what you approve and send.",
          "Health, risk and revenue figures are calculated by code from your data, and each one links to the records behind it.",
        ],
      },
      {
        h: "Connected tools and third parties",
        p: [
          "When you connect a third-party tool, you authorise Muster to read (and, where you allow it, write) the data that tool makes available, within the permissions you grant. Your use of each tool stays subject to its own terms. We are not responsible for third-party tools, their availability or changes to their APIs, but we will tell you if a change stops a connection from working.",
        ],
      },
    ],
  },
  {
    h: "Your data",
    clauses: [
      {
        h: "You own your data",
        p: [
          "Everything you connect, upload or create in Muster, including your customer records and the drafts and notes made from them (“Customer Data”), belongs to you. You give us permission to process Customer Data only to provide, secure and support the Services for you.",
        ],
      },
      {
        h: "No training, no sharing",
        p: [
          "We do not use Customer Data to train AI models, and we do not share it with other customers. Muster uses Anthropic's Claude models under commercial terms that do not allow your data to be used to train their models.",
        ],
      },
      {
        h: "Your responsibilities for Customer Data",
        p: [
          "You confirm that you have the right to share Customer Data with us and that doing so does not break any law, contract or privacy notice that applies to you. This includes giving any notices to, and getting any consents from, your own customers and staff that the law requires.",
        ],
      },
      {
        h: "Export and deletion",
        p: [
          "Admins can export all workspace data at any time. You can ask us to delete your workspace and its data at any time by writing to hello@nexaworks.tech.",
        ],
      },
      {
        h: "Feedback",
        p: [
          "If you send us ideas or suggestions about Muster, we may use them to improve the product without owing you anything. This does not give us any rights to your Customer Data.",
        ],
      },
    ],
  },
  {
    h: "Acceptable use",
    intro: [
      "You agree not to, and not to let anyone else:",
      "(a) use Muster to send spam or messages your recipients have not agreed to receive; (b) upload unlawful content or malicious code; (c) try to get around security, rate limits or plan limits, or access another customer's data; (d) overload or disrupt the Services; (e) copy, decompile or reverse engineer the Services, except where the law allows it; (f) resell or sublicense the Services; or (g) use Muster to build a competing product or to benchmark it for a competitor.",
      "If we see use that puts the Services, other customers or the public at risk, we may suspend the affected access straight away and will tell you why.",
    ],
  },
  {
    h: "Confidentiality",
    clauses: [
      {
        h: "Use and protection",
        p: [
          "Each of us may share confidential information with the other, such as Customer Data, pricing, product plans or security details. The receiving party will use it only for this agreement, protect it with at least reasonable care, and share it only with staff and service providers who need it and are bound by similar duties.",
        ],
      },
      {
        h: "Exceptions",
        p: [
          "These duties do not apply to information that is or becomes public through no fault of the receiving party, was already known to it, is independently developed, or is lawfully received from someone else. If the law or a court requires disclosure, the receiving party will give notice where allowed and share only what is required.",
        ],
      },
    ],
  },
  {
    h: "Free trial, term and termination",
    clauses: [
      {
        h: "Free trial",
        p: [
          <>
            New workspaces can try Muster free for 1 month with up to 5 users and no credit card. The trial never turns into a paid plan without your clear agreement. Our{" "}
            <Link href="/trial-terms">free trial terms</Link> explain the details.
          </>,
        ],
      },
      {
        h: "Term and renewal",
        p: [
          "A paid plan runs for the billing period you choose, monthly or yearly, and renews for the same period unless you cancel before the renewal date. We will remind you before a yearly plan renews.",
        ],
      },
      {
        h: "Cancellation by you",
        p: [
          <>
            You can cancel at any time by writing to hello@nexaworks.tech. Cancellation takes effect at the end of the current billing period, and you keep access until then. See our{" "}
            <Link href="/cancellation-policy">cancellation policy</Link> and{" "}
            <Link href="/refund-policy">refund policy</Link>.
          </>,
        ],
      },
      {
        h: "Suspension or termination by us",
        p: [
          "We may suspend or end your access if you seriously break these terms and do not fix the problem within 14 days of our notice, if fees are more than 30 days overdue, or straight away where needed to stop harm to the Services or others. If we end the Services for our own convenience, we will give you at least 30 days' notice and refund any prepaid fees for the unused period.",
        ],
      },
      {
        h: "After the agreement ends",
        p: [
          "When your plan or trial ends, you can export your data. We keep the workspace for 30 days in case you change your mind, then permanently delete it, unless you ask us to delete it sooner or the law requires us to keep something longer. Sections that by their nature should survive, such as confidentiality, fees owed and liability, continue after the agreement ends.",
        ],
      },
    ],
  },
  {
    h: "Fees and payment",
    clauses: [
      {
        h: "Plans and prices",
        p: [
          <>
            Our plans and prices are published on our <Link href="/pricing">pricing page</Link>. Starter is $49 a month, Growth is $99 a month and Pro is $625 a month; Enterprise is priced by agreement. Every plan includes 5 users, and each extra user is $20 a month. Yearly billing costs 10 months&apos; price. There is no implementation fee.
          </>,
        ],
      },
      {
        h: "Billing and plan changes",
        p: [
          "Fees are charged in advance for each billing period. Upgrades take effect straight away and are charged for the rest of the current period; downgrades take effect from the next billing period. If we change our prices, the new price applies only from your next renewal, and we will tell you at least 30 days before.",
        ],
      },
      {
        h: "Taxes",
        p: [
          "Prices do not include taxes such as GST or VAT unless stated. You pay any taxes that apply to your purchase, other than taxes on our income.",
        ],
      },
      {
        h: "Billing questions",
        p: [
          "If you think a charge is wrong, tell us within 30 days of the invoice and we will work with you in good faith to resolve it. Undisputed amounts that stay unpaid after a reminder may lead to suspension as set out in section 5.4.",
        ],
      },
    ],
  },
  {
    h: "Personal data",
    clauses: [
      {
        h: "Our roles",
        p: [
          <>
            For personal data inside Customer Data, you decide why and how it is processed, and we process it on your behalf and on your instructions. For personal data we collect to run our own business, such as account and billing details, we are responsible for it as described in our{" "}
            <Link href="/privacy">privacy policy</Link>, including your rights under India&apos;s Digital Personal Data Protection Act, 2023.
          </>,
        ],
      },
      {
        h: "Service providers",
        p: [
          "We use a small number of service providers to run Muster, including our hosting provider, Anthropic for AI processing, Resend for email delivery and, where you turn it on, Slack for notifications. They process data only to provide their service to us and are bound by confidentiality and security obligations. The current list is in our privacy policy.",
        ],
      },
      {
        h: "Security",
        p: [
          <>
            We protect Customer Data with technical and organisational measures appropriate to the risk, including workspace isolation, role-based access, encryption and an append-only audit log. Our <Link href="/security">security page</Link> describes them. If we become aware of a breach affecting your Customer Data, we will tell you without undue delay.
          </>,
        ],
      },
    ],
  },
  {
    h: "Intellectual property",
    clauses: [
      {
        h: "Ours",
        p: [
          "We own Muster, including its software, models, prompts, designs, documentation and the Muster AI name and logo. These terms give you the right to use the Services during your subscription; they do not transfer any ownership to you.",
        ],
      },
      {
        h: "Yours",
        p: [
          "You keep all rights in Customer Data and in the output Muster creates for you from it, such as drafts and reports, and you may use that output freely.",
        ],
      },
    ],
  },
  {
    h: "Warranties and liability",
    clauses: [
      {
        h: "What we promise",
        p: [
          "We will provide the Services with reasonable skill and care and in line with their description. Beyond that, and to the extent the law allows, the Services are provided “as is”. We do not promise that they will be uninterrupted or error-free, or that any particular customer will renew.",
        ],
      },
      {
        h: "Indirect losses",
        p: [
          "To the extent the law allows, neither of us is liable for indirect or consequential losses, or for loss of profits, revenue, goodwill or data, even if warned they were possible.",
        ],
      },
      {
        h: "Liability cap",
        p: [
          "To the extent the law allows, each party's total liability under these terms is limited to the fees you paid us in the 12 months before the event giving rise to the claim. This cap does not apply to your payment obligations, to breaches of the acceptable use section, or to liability that cannot be limited by law.",
        ],
      },
      {
        h: "Events outside our control",
        p: [
          "Neither of us is responsible for delays or failures caused by events beyond reasonable control, such as natural disasters, wide-scale internet or cloud outages, or government action.",
        ],
      },
    ],
  },
  {
    h: "AI Visibility Audits",
    intro: [
      "AI Visibility Audits are a separate, one-time NexaWorks service and are not part of Muster. Each audit's scope, deliverables and delivery time are shown before you pay.",
      "Audits are billed upfront in INR or USD as quoted. Payments are processed by Razorpay; we never see or store your card, UPI or bank details. Work starts once payment is confirmed. Our refund policy and cancellation policy explain how audit payments are handled.",
      "Once paid, the audit report is yours to use within your business. Our methods, scoring models and templates remain our intellectual property.",
    ],
  },
  {
    h: "General",
    clauses: [
      {
        h: "Changes to these terms",
        p: [
          "We may update these terms from time to time. For material changes we will give at least 30 days' notice by email or in the product before they take effect. If you do not agree, you can cancel before the change applies. The date at the top shows the latest version.",
        ],
      },
      {
        h: "Assignment",
        p: [
          "Neither of us may transfer this agreement without the other's written consent, except to a successor in a merger, acquisition or sale of substantially all of the relevant business, with notice to the other party.",
        ],
      },
      {
        h: "Publicity",
        p: [
          "We will not use your name or logo as a customer reference without your permission.",
        ],
      },
      {
        h: "Entire agreement and notices",
        p: [
          "These terms, together with any order form and the policies linked here, are the whole agreement between us about the Services. If an order form signed by both of us conflicts with these terms, the order form wins. If any part is found unenforceable, the rest stays in force. Not enforcing a right is not a waiver of it. Notices to us go to hello@nexaworks.tech; notices to you go to the email address of your workspace admin.",
        ],
      },
    ],
  },
  {
    h: "Governing law and disputes",
    intro: [
      "These terms are governed by the laws of India. We will first try to settle any dispute through good-faith discussion. If that fails within 30 days, the courts of Mumbai, Maharashtra have exclusive jurisdiction.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalShell
      title="Terms of Service"
      updated={UPDATED}
      current="/terms"
      sections={SECTIONS}
      lead={
        <>
          <p>
            These terms are an agreement between <strong>NexaWorks Technologies</strong>, based in Mumbai, Maharashtra, India (“NexaWorks”, “we”, “us” or “our”), and you, the person or organisation using our services (“you” or the “Customer”). They cover Muster AI (“Muster”), our websites and our one-time AI Visibility Audits.
          </p>
          <p>
            By creating a workspace, starting a trial or using Muster, you agree to these terms. If you accept them for an organisation, you confirm that you have authority to bind it, and “you” means that organisation. These terms also include our{" "}
            <Link href="/privacy">privacy policy</Link>, <Link href="/trial-terms">free trial terms</Link> and{" "}
            <Link href="/security">security practices</Link>.
          </p>
        </>
      }
    />
  );
}
