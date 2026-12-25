import { pageMetadata } from "@/lib/og";
import { COMPANY } from "@/lib/company";
import Link from "next/link";
import FoundingTeam from "@/components/marketing/FoundingTeam";

export const metadata = pageMetadata({
  title: "Meet the NexaWorks Founders Behind Muster",
  description:
    "Meet the team behind Muster AI, the revenue retention assistant for CS teams, built by NexaWorks Technologies.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section
        className="sp-section"
        style={{ backgroundColor: "var(--nw-canvas)" }}
      >
        <div className="container-nw max-w-3xl page-intro">
          <p className="eyebrow mb-6" style={{ color: "var(--nw-accent)" }}>
            About NexaWorks
          </p>
          <h1 className="mb-10" style={{ color: "var(--nw-ink)" }}>
            Founder-led.
            <br />
            No layers.
          </h1>

          <div
            className="text-lg leading-relaxed space-y-6"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            <div
              className="border-l-2 pl-5 mb-8"
              style={{ borderColor: "var(--nw-accent)" }}
            >
              <FoundingTeam />
              <a
                href="mailto:hello@nexaworks.tech"
                className="inline-block mt-2 text-sm underline underline-offset-4"
              >
                Talk directly with the founding team →
              </a>
            </div>
            <p
              className="text-xl md:text-2xl"
              style={{ color: "var(--nw-ink)" }}
            >
              <a href={COMPANY + "/company"} className="underline underline-offset-4">NexaWorks Technologies</a> builds Muster AI in Mumbai, India. We help customer success teams see which renewals need attention and why.
            </p>

            <p>
              A CSM managing dozens of accounts cannot check all of them
              every day. Accounts quietly go at risk and do not renew. Muster
              watches every account, warns the CSM while the renewal can still be
              saved, and drafts the save. The CSM approves.
            </p>

            <p>
              Muster is a helper, not a replacement. It works alongside the
              tools your team already runs, and your CSMs keep the relationships
              and the judgement. When you talk to us, you talk directly with the
              founding team.
            </p>
          </div>

          <hr
            className="my-16 border-t"
            style={{ borderColor: "var(--nw-line-light)" }}
          />

          <h2 className="mb-8" style={{ color: "var(--nw-ink)" }}>
            Our Philosophy
          </h2>

          <ul
            className="space-y-6 text-lg leading-relaxed"
            style={{ color: "var(--nw-ink-soft)" }}
          >
            <li className="flex gap-4">
              <div
                className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                style={{ backgroundColor: "var(--nw-accent)" }}
              />
              <div>
                <strong style={{ color: "var(--nw-ink)" }}>
                  Honesty over Hype:
                </strong>{" "}
                AI isn&apos;t magic. It&apos;s a tool for extracting patterns.
                We don&apos;t overpromise.
              </div>
            </li>
            <li className="flex gap-4">
              <div
                className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                style={{ backgroundColor: "var(--nw-accent)" }}
              />
              <div>
                <strong style={{ color: "var(--nw-ink)" }}>Clear Pricing:</strong>{" "}
                One published monthly price per plan and no implementation fee.
                You should know exactly what you&apos;re paying for.
              </div>
            </li>
            <li className="flex gap-4">
              <div
                className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                style={{ backgroundColor: "var(--nw-accent)" }}
              />
              <div>
                <strong style={{ color: "var(--nw-ink)" }}>
                  Human-in-the-Loop:
                </strong>{" "}
                Customer emails require approval by default. Pricing,
                legal, security, cancellation and complaints always go to a
                person. Pro admins can enable guarded auto-send for eligible steps.
              </div>
            </li>
          </ul>

          <div
            className="mt-16 p-8 md:p-12"
            style={{
              backgroundColor: "var(--nw-warm-100)",
              border: "1px solid var(--nw-line-light)",
            }}
          >
            <h3 className="mb-6" style={{ color: "var(--nw-ink)" }}>
              See Muster on your own accounts.
            </h3>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-medium text-white transition-colors"
              style={{ backgroundColor: "var(--nw-ink)" }}
            >
              Book a 15-min call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
