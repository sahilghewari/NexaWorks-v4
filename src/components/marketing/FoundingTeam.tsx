import styles from "./FoundingTeam.module.css";

/* Equal co-founders, listed alphabetically by first name and shown side by side. */
const founders = [
  { name: "Mangala Sawant", initial: "M", role: "Co-founder" },
  { name: "Pavan Babar", initial: "P", role: "Co-founder" },
  { name: "Sahil Ghewari", initial: "S", role: "Co-founder" },
];

export default function FoundingTeam() {
  return (
    <ul className={styles.roster} aria-label="NexaWorks founding team">
      {founders.map((founder) => (
        <li className={styles.person} key={founder.name}>
          <span className={styles.initial} aria-hidden="true">
            {founder.initial}
          </span>
          <div>
            <strong className={styles.name}>{founder.name}</strong>
            <span className={styles.role}>{founder.role}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
