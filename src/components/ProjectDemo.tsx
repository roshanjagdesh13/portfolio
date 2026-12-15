import { useState, type CSSProperties } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { CaseStudy } from "../data/caseStudies";
import { ProjectVisual } from "./ProjectVisual";
import type { ProjectItem } from "../data/projects";

const screens: Partial<Record<CaseStudy["mode"], string[]>> = {
  lab: ["Interquartile range", "Confusion matrix", "Breadth-first search"],
  risk: ["Ordinary transfer", "Review example"],
  models: ["Random Forest", "Keras MLP", "SVM", "Logistic regression"],
  budget: ["Budget summary", "Field status", "Citizen report"],
  mobile: ["Authentication", "Citizen workspace", "Government audit"],
  feedback: ["Submitted", "In review", "Resolved"],
  inquiry: ["Web development", "Mobile development", "Custom software"],
  archive: ["Arrays", "Trees", "Dynamic programming"],
};
const outcomes: Partial<Record<CaseStudy["mode"], string[]>> = {
  lab: [
    "Q1 = 4, Q3 = 10. The upper fence is 19, so the sample value 24 is flagged.",
    "22 of 25 illustrative predictions match the expected class.",
    "From A, visit its neighbors B and C before visiting their children.",
  ],
  risk: [
    "Usual amount · known device · normal cadence",
    "Unusual amount · new device · repeated transfers",
  ],
  budget: [
    "Approved allocation and tracked expenditure",
    "Milestones and project updates",
    "Citizen complaint and progress tracking",
  ],
  mobile: [
    "Sign in and account state",
    "Project lookup and issue reporting",
    "Review and audit reference screens",
  ],
  feedback: [
    "A user submits feedback with a category and rating",
    "An administrator examines the record",
    "An administrator records a response",
  ],
  inquiry: [
    "Service scope → website requirements",
    "Service scope → app requirements",
    "Service scope → integration requirements",
  ],
  archive: [
    "Indexing and search",
    "Traversal and structure",
    "State and recurrence",
  ],
};
const scores = [0.9327, 0.9289, 0.9283, 0.8349];
const tones = [
  "#ffb36a",
  "#83c4ff",
  "#b9e4a4",
  "#e9acff",
  "#ff8f86",
  "#ffe08a",
];

function Cube() {
  const [turn, setTurn] = useState(0);
  const [moves, setMoves] = useState(0);
  const [paint, setPaint] = useState<Record<number, number>>({});
  return (
    <>
      <div className="cube-scene">
        <div
          className="cube"
          style={{ "--turn": turn * 90 - 29 + "deg" } as CSSProperties}
          aria-hidden="true"
        >
          {tones.map((tone, face) => (
            <div
              className="cube-face"
              key={tone}
              style={{ "--tone": tones[paint[face] ?? face] } as CSSProperties}
            >
              {Array.from({ length: 25 }, (_, tile) => (
                <i key={tile} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="row cube-controls">
        <button className="outline" onClick={() => setTurn(turn - 1)}>
          <ChevronLeft /> Turn left
        </button>
        <button className="outline" onClick={() => setTurn(turn + 1)}>
          Turn right <ChevronRight />
        </button>
        <button
          className="outline"
          onClick={() => {
            const face = ((turn % 4) + 4) % 4;
            setPaint({
              ...paint,
              [face]: ((paint[face] ?? face) + 1) % tones.length,
            });
            setMoves(moves + 1);
          }}
        >
          Change face color
        </button>
        <output>{moves} color changes</output>
      </div>
    </>
  );
}
function Trace({ project }: { project: ProjectItem }) {
  const [input, setInput] = useState(28);
  const [run, setRun] = useState(false);
  const isCodeforces = project.id === "solved-codeforce";
  const denominations = [100, 20, 10, 5, 1];
  let balance = input;
  const trace = denominations.map((denomination) => {
    const taken = Math.floor(balance / denomination);
    balance %= denomination;
    return { denomination, taken, balance };
  });
  return (
    <div className="trace">
      <label>
        {isCodeforces ? "Amount (Hit the Lottery example)" : "Sample input"}
        <input
          type="number"
          min="0"
          max="10000"
          value={input}
          onChange={(e) => {
            setInput(
              Math.max(0, Math.min(10000, Math.trunc(Number(e.target.value)))),
            );
            setRun(false);
          }}
        />
      </label>
      <button className="primary" onClick={() => setRun(true)}>
        Trace example <ArrowRight />
      </button>
      {run && (
        <output>
          {isCodeforces ? (
            trace
              .filter((line) => line.taken)
              .map((line) => (
                <span key={line.denomination}>
                  {line.taken} × {line.denomination} → {line.balance} remaining
                  <br />
                </span>
              ))
          ) : (
            <span>
              Input {input} → validation → even or odd →{" "}
              {input % 2 === 0 ? "even" : "odd"}. This is a portfolio example.
            </span>
          )}
          {isCodeforces && (
            <strong>
              {trace.reduce((sum, line) => sum + line.taken, 0)} notes
            </strong>
          )}
        </output>
      )}
    </div>
  );
}
export default function ProjectDemo({
  project,
  study,
}: {
  project: ProjectItem;
  study: CaseStudy;
}) {
  const [selected, setSelected] = useState(0);
  const options = screens[study.mode];
  return (
    <div className={"demo demo-" + study.mode} lang="en" dir="ltr">
      <p className="demo-caption">
        {study.mode === "models"
          ? "Interactive chart · published repository results"
          : "Interactive illustration · sample data where shown"}
      </p>
      {study.mode === "cube" ? (
        <Cube />
      ) : study.mode === "trace" ? (
        <Trace project={project} />
      ) : (
        <>
          {options && (
            <div className="row demo-choice">
              {options.map((option, index) => (
                <button
                  key={option}
                  className="outline"
                  aria-pressed={index === selected}
                  onClick={() => setSelected(index)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
          {study.mode === "models" ? (
            <div className="model-chart" key={selected}>
              <div className="model-value" role="status">
                <span>{options?.[selected]}</span>
                <strong>{scores[selected].toFixed(4)}</strong> ROC-AUC
              </div>
              {scores.map((score, i) => (
                <div key={score} className={selected === i ? "chosen" : ""}>
                  <span>{options?.[i]}</span>
                  <meter
                    min={0}
                    max={1}
                    value={score}
                    aria-label={options?.[i]}
                  />
                  {score.toFixed(4)}
                </div>
              ))}
            </div>
          ) : study.mode === "architecture" ? (
            <ProjectVisual project={project} />
          ) : (
            <div className="demo-output" key={selected} role="status">
              <small>{options?.[selected]}</small>
              <h3>{outcomes[study.mode]?.[selected]}</h3>
              {study.mode === "risk" && (
                <meter
                  aria-label="Illustrative risk level"
                  min={0}
                  max={100}
                  value={selected ? 82 : 23}
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
