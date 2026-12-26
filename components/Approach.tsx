import { useState } from "react";
import { Plus } from "lucide-react";
import styles from "./story.module.css";

const reasons = [
  [
    "Innovative solutions",
    "We test the riskiest idea in a prototype before you commit to a full build.",
  ],
  [
    "Custom-built products",
    "We start with how your team works and design around the steps that cost you time.",
  ],
  [
    "Scalable architecture",
    "We plan for busy periods and test what happens when more people sign in at once.",
  ],
  [
    "Modern technologies",
    "We pick tools your team can maintain and explain the costs of each choice.",
  ],
  [
    "Transparent communication",
    "You see working demos and make decisions with the schedule and budget in view.",
  ],
  [
    "Performance optimization",
    "We measure real load times and remove the bottlenecks that slow down your users.",
  ],
  [
    "Security and reliability",
    "We review who can access your data and plan how to recover from an outage.",
  ],
  [
    "Dedicated support",
    "After launch, we track issues and prioritize fixes with your team.",
  ],
];

export default function Approach() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <section className="section shell">
      <p className="eyebrow">Our approach</p>
      <h2 className="section-title">Why choose QuntaX?</h2>
      <div className={styles.pieces}>
        {reasons.map(([title, body], i) => {
          const open = expanded === i;
          return (
            <button
              className={styles.piece}
              key={title}
              aria-expanded={open}
              aria-controls={"reason-" + i}
              onClick={() => setExpanded(open ? null : i)}
            >
              <Plus className={styles.plus} size={19} aria-hidden="true" />
              <svg
                className={styles.form}
                viewBox="-70 -70 140 140"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                {Array.from({ length: 19 }, (_, j) => {
                  const angle = j * [10, 3, 4, 5, 6, 9, 2, 10][i];
                  const offset = (j - 9) * [0, 2, 3, 0, 1, 0, 2, 0][i];
                  const w =
                    [106, 76, 60, 84, 80, 94, 79, 84][i] -
                    j * (i % 3 === 0 ? 2 : 0.4);
                  const h =
                    [51, 62, 60, 84, 64, 30, 79, 82][i] -
                    j * (i % 3 === 0 ? 2 : 0.4);
                  return (
                    <rect
                      key={j}
                      width={w}
                      height={h}
                      x={-w / 2}
                      y={-h / 2}
                      rx={[32, 11, 32, 12, 50, 20, 9, 22][i]}
                      opacity={0.28 + j * 0.038}
                      transform={`rotate(${angle}) translate(${offset} 0)`}
                    />
                  );
                })}
              </svg>
              <strong>{title}</strong>
              <span id={"reason-" + i} aria-hidden={!open}>
                {body}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
