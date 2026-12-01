"use client";

import { useState } from "react";
import table from "./risk-table.json";

type Key = "failures" | "absences" | "goout" | "studytime";

const controls: { key: Key; label: string; format: (v: number) => string }[] = [
  { key: "failures", label: "Past class failures", format: (v) => (v === 3 ? "3 or more" : String(v)) },
  { key: "absences", label: "School absences", format: (v) => String(v) },
  { key: "goout", label: "Goes out with friends", format: (v) => ["", "very rarely", "rarely", "sometimes", "often", "very often"][v] },
  { key: "studytime", label: "Weekly study time", format: (v) => ["", "under 2 h", "2 to 5 h", "5 to 10 h", "over 10 h"][v] },
];

const probabilities = table.probabilities as Record<string, number>;
const scores = table.datasetScores as number[];

function percentile(score: number) {
  let below = 0;
  while (below < scores.length && scores[below] < score) below++;
  return Math.round((below / scores.length) * 100);
}

/**
 * The start-of-year model from my student-performance-ml project, running on real model outputs:
 * every combination of these four inputs was scored in Python and exported to risk-table.json.
 */
export function RiskDemo() {
  const [index, setIndex] = useState<Record<Key, number>>({ failures: 0, absences: 2, goout: 2, studytime: 1 });

  const values = Object.fromEntries(
    controls.map(({ key }) => [key, table.options[key][index[key]]]),
  ) as Record<Key, number>;
  const score = probabilities[`${values.failures}-${values.absences}-${values.goout}-${values.studytime}`];
  const rank = percentile(score);
  const flagged = score >= table.threshold;

  return (
    <figure className="demo" aria-labelledby="demo-title">
      <div className="demo-head">
        <p id="demo-title" className="demo-title">
          Try my model
        </p>
        <p className="demo-sub">Start-of-year risk of failing maths, before any grades exist</p>
      </div>

      <div className="demo-body">
        {controls.map(({ key, label, format }) => {
          const options = table.options[key];
          return (
            <label key={key} className="demo-control">
              <span className="demo-label">
                {label}
                <b>{format(values[key])}</b>
              </span>
              <input
                type="range"
                min={0}
                max={options.length - 1}
                step={1}
                value={index[key]}
                aria-valuetext={format(values[key])}
                onChange={(e) => setIndex({ ...index, [key]: Number(e.target.value) })}
              />
            </label>
          );
        })}

        <div className="demo-result" aria-live="polite">
          <p className="demo-rank">
            Riskier than <b>{rank}%</b> of the {table.students} students in the data
          </p>
          <div className="demo-meter" aria-hidden>
            <span style={{ width: `${Math.max(rank, 2)}%` }} />
          </div>
          <p className={flagged ? "demo-verdict demo-verdict-flag" : "demo-verdict"}>
            {flagged ? "Flagged for a check-in with a teacher" : "Not flagged"}
          </p>
        </div>
      </div>
      <figcaption className="demo-caption">
        {table.model}, test ROC-AUC {table.rocAuc.toFixed(2)}. Scores come from the trained model; other inputs are
        set to a typical student.
      </figcaption>
    </figure>
  );
}
