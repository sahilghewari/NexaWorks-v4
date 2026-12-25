import { FOUNDERS } from "@/lib/company";
import styles from "./FoundingTeam.module.css";

/* Equal co-founders, listed alphabetically by first name and shown side by side. */
export default function FoundingTeam() {
  return (
    <ul className={styles.roster} aria-label="NexaWorks founding team">
      {FOUNDERS.map((founder) => (
        <li className={styles.person} key={founder.name}>
          <span className={styles.initial} aria-hidden="true">
            {founder.name[0]}
          </span>
          <div>
            <a className={styles.name} href={founder.url} aria-label={`${founder.name} at NexaWorks`}>{founder.name}</a>
            <span className={styles.role}>Co-founder</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
