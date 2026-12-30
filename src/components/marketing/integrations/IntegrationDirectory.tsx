"use client";

import { useState } from "react";
import { Code2, Search } from "lucide-react";
import { INTEGRATION_SECTIONS, INTEGRATIONS, LIVE_COUNT, type Integration } from "@/data/integrations";
import "./integrations.css";

function Logo({ i }: { i: Integration }) {
  return (
    <span className="in-logo" aria-hidden="true">
      {i.path ? (
        <svg viewBox="0 0 24 24">
          <path d={i.path} fill={`#${i.hex}`} />
        </svg>
      ) : i.img ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny local logos, nothing to optimise
        <img src={i.img} alt="" width={26} height={26} loading="lazy" />
      ) : (
        <Code2 size={24} />
      )}
    </span>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

/** Every connector by section, with what it brings in and whether it works today. */
export default function IntegrationDirectory() {
  const [query, setQuery] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const q = query.trim().toLowerCase();
  const shown = INTEGRATIONS.filter(
    (i) => (!liveOnly || i.live) && (!q || `${i.name} ${i.section} ${i.about}`.toLowerCase().includes(q)),
  );
  const sections = INTEGRATION_SECTIONS.filter((s) => shown.some((i) => i.section === s.name));

  return (
    <div className="in-body">
      <div className="in-tools">
        <label className="in-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search connectors</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search connectors" />
        </label>
        <div className="in-toggle" role="group" aria-label="Show">
          <button type="button" aria-pressed={!liveOnly} onClick={() => setLiveOnly(false)}>
            All {INTEGRATIONS.length}
          </button>
          <button type="button" aria-pressed={liveOnly} onClick={() => setLiveOnly(true)}>
            Ready now {LIVE_COUNT}
          </button>
        </div>
      </div>

      <div className="in-layout">
        <nav className="in-nav" aria-label="Sections">
          {sections.map((s) => (
            <a key={s.name} href={`#${slug(s.name)}`}>
              {s.name} <span>{shown.filter((i) => i.section === s.name).length}</span>
            </a>
          ))}
        </nav>
        <div>
          {sections.map((s) => (
            <section key={s.name} id={slug(s.name)} className="in-sec" aria-labelledby={`${slug(s.name)}-h`}>
              <h2 id={`${slug(s.name)}-h`}>{s.name}</h2>
              <p className="in-about">
                {s.about}
                {s.plan && ` Included in ${s.plan}.`}
              </p>
              <ul>
                {shown
                  .filter((i) => i.section === s.name)
                  .map((i) => (
                    <li key={i.key} className={i.live ? "is-live" : ""}>
                      <Logo i={i} />
                      <div>
                        <h3>{i.name}</h3>
                        <p>{i.about}</p>
                      </div>
                      <span className="in-tag">{i.live ? "Ready now" : "Coming soon"}</span>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          <p className="in-none" role="status">
            {shown.length === 0 && `No connector matches "${query}". You can always start with a CSV.`}
          </p>
        </div>
      </div>
    </div>
  );
}
