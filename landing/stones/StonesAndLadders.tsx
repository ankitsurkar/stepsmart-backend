import React, { useEffect, useRef, useState } from "react";
import { Die, Mark, Hills } from "./Art";
import { questions, layers, options, type AnswerValue, type Question } from "./content";
import { fresh, key, load, answer, roll, shortlist, stages, type Game, type Stage } from "./engine";
import "./stones.css";

function Board({ game, picks, edit }: { game: Game; picks: Question[]; edit: (index: number) => void }) {
  return (
    <section aria-label="Journey board" className="sl-board">
      <Hills />
      {[4, 3, 2, 1, 0].map((l) => (
        <div
          key={l}
          className={
            "sl-row " +
            (Math.floor((game.current ?? -1) / 4) === l ? "active" : "")
          }
        >
          {(l % 2 || l === 4 ? [3, 2, 1, 0] : [0, 1, 2, 3]).map((x) => {
            const i = l * 4 + x,
              q = questions[i],
              v = game.answers[q.id],
              chosen = picks.some((p) => p.id === q.id);
            const label =
              "Tile " +
              (i + 1) +
              ", " +
              layers[l][0] +
              ", " +
              (v ? options[v] : "Unanswered");
            return (
              <button
                key={i}
                className={"sl-tile " + (v || "") + (chosen ? " chosen" : "")}
                disabled={!v}
                aria-current={game.current === i ? "step" : undefined}
                aria-label={label + (v ? ", edit answer" : "")}
                onClick={() => edit(i)}
              >
                <span>{i + 1}</span>
                {v && <Mark value={v} />}
              </button>
            );
          })}
          <strong>
            <small>0{l + 1}</small>
            {layers[l][0]}
          </strong>
        </div>
      ))}
      <div className="sl-key">
        {["Clear", "Small stone", "Large stone", "Unsure"].map((s, i) => (
          <span key={s}>
            <Mark value={["yes", "partly", "not_yet", "unknown"][i]} />
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}

export default function StonesAndLadders() {
  const [g, set] = useState(load),
    [guide, show] = useState(false),
    [reset, confirmReset] = useState(false);
  const [saved, save] = useState(true),
    [rolling, spin] = useState(false);
  const focus = useRef<HTMLHeadingElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const n = g.rolls.at(-1),
    count = Object.keys(g.answers).length,
    q = g.current === null ? undefined : questions[g.current],
    end = g.view === "results";
  const picks = end ? shortlist(g.answers, g.stage) : [];
  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    try {
      if (g === fresh) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(g));
      save(true);
    } catch {
      save(false);
    }
  }, [g]);
  useEffect(() => {
    if (g !== fresh || guide || reset) focus.current?.focus();
  }, [guide, reset, g.current, n, end]);
  function toss() {
    spin(true);
    timer.current = setTimeout(() => {
      set(roll);
      spin(false);
    }, 420);
  }
  const heading = { tabIndex: -1, ref: focus };
  const stage = (
    <label>
      Where are you in your search?
      <select
        value={g.stage}
        disabled={rolling}
        onChange={(e) => set({ ...g, stage: e.target.value as Stage })}
      >
        {Object.entries(stages).map(([id, [name]]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="sl">
      <main>
        <div className="sl-title">
          <div>
            <small className="sl-badge">STONES &amp; LADDERS</small>
            <h1>
              {guide
                ? "The five layers of a PM transition"
                : end
                  ? "Your PM transition map"
                  : "Why aren’t you getting PM interview calls?"}
            </h1>
          </div>
          <div className="sl-tools">
            <div className="sl-count">
              {count} / 20 answered
              <progress aria-label="Questions answered" value={count} max="20" />
            </div>
            <button disabled={rolling} onClick={() => confirmReset(!reset)}>Start over</button>
          </div>
        </div>
        {reset ? (
          <section className="sl-panel">
            <h2 {...heading}>Clear your progress on this browser?</h2>
            <button
              className="primary"
              onClick={() => {
                set(fresh);
                show(false);
                confirmReset(false);
                window.scrollTo(0, 0);
              }}
            >
              Clear and restart
            </button>
            <button onClick={() => confirmReset(false)}>Cancel</button>
          </section>
        ) : guide ? (
          <section className="sl-panel">
            <h2 {...heading}>How the layers work together</h2>
            <p>
              You can revisit any layer. A stone represents a possible obstacle.
              A ladder is an action you can try.
            </p>
            {layers.map(([name, desc, example], i) => (
              <article key={name}>
                <small>
                  0{i + 1} / {name}
                </small>
                <h3>{desc}</h3>
                <p>{example}</p>
              </article>
            ))}
            <button className="primary" onClick={() => show(false)}>
              Back to the board
            </button>
          </section>
        ) : (
          <div className="sl-layout">
            <Board
              game={g}
              picks={picks}
              edit={(i) => {
                if (!rolling) set({ ...g, current: i, view: "play" });
              }}
            />
            <section className="sl-panel">
              {end ? (
                <>
                  <small>YOUR NEXT MOVES</small>
                  <h2 {...heading}>
                    {!picks.length
                      ? "You reported support across all five layers"
                      : picks.every((p) => g.answers[p.id] === "unknown")
                        ? "What to check first"
                        : "Where you might be getting stuck"}
                  </h2>
                  {stage}
                  <p>{stages[g.stage][2]}</p>
                  {picks.map((p) => {
                    const unknown = g.answers[p.id] === "unknown";
                    return (
                      <article key={p.id}>
                        <small>
                          Tile {p.i + 1} · {layers[p.layer][0]} ·{" "}
                          {unknown ? "Unknown" : "Potential stone"}
                        </small>
                        <h3>{unknown ? p.text : p.stone}</h3>
                        <p>You chose “{options[g.answers[p.id]!]}”</p>
                        <strong>
                          <Mark value={unknown ? "unknown" : "ladder"} />
                          {unknown ? "Check first" : "Your ladder"}
                        </strong>
                        <p>{unknown ? p.check : p.action}</p>
                        <button
                          onClick={() =>
                            set({ ...g, current: p.i, view: "play" })
                          }
                        >
                          Review answer
                        </button>
                      </article>
                    );
                  })}
                  <p>
                    Select any tile to review your answer. Your stage helps
                    prioritise actions. These answers cannot establish
                    readiness.
                  </p>
                  <article>
                    <small>Optional next step</small>
                    <h3>PM-X Accelerator</h3>
                    <p>
                      You can work through these five layers independently.
                      If you’d like guidance, consider StepSmart’s PM-X
                      Accelerator and ask how it fits your current hiring stage.
                    </p>
                  </article>
                </>
              ) : q ? (
                <>
                  <div className="sl-face">
                    <Die n={q.layer + 1} />
                  </div>
                  <small>
                    Layer {q.layer + 1} · {layers[q.layer][0]} · {(q.i % 4) + 1}{" "}
                    of 4
                  </small>
                  <h2
                    {...heading}
                    aria-label={
                      layers[q.layer][0] +
                      ", question " +
                      ((q.i % 4) + 1) +
                      " of 4. " +
                      q.text
                    }
                  >
                    {q.text}
                  </h2>
                  <p>{q.hint}</p>
                  {Object.entries(options).map(([v, label]) => (
                    <button
                      className="sl-option"
                      key={v}
                      aria-pressed={g.answers[q.id] === v}
                      onClick={() => set(answer(g, v as AnswerValue))}
                    >
                      <Mark value={v} />
                      {label}
                    </button>
                  ))}
                </>
              ) : (
                <>
                  <div className={"sl-roll " + (rolling ? "rolling" : "")}>
                    <Die key={n} n={n || 5} />
                  </div>
                  <h2 {...heading}>
                    {n === 6
                      ? "6 · Bonus roll!"
                      : n
                        ? layers[n - 1][0] + " complete"
                        : "Roll to reveal a layer"}
                  </h2>
                  <p>
                    {n === 6
                      ? "A useful work sample can show why you rejected an alternative. Roll again to discover your next layer."
                      : n
                        ? "Your answers are on the board. Select any completed tile to change an answer."
                        : "Each roll opens a new layer with four questions. Roll a six for a tip and another turn."}
                  </p>
                  {!n && stage}
                  <button className="primary" disabled={rolling} onClick={toss}>
                    {rolling ? "Rolling…" : n ? "Roll again" : "Roll the dice"}{" "}
                    <span>→</span>
                  </button>
                </>
              )}
              <button
                className="sl-link"
                disabled={rolling}
                onClick={() => show(true)}
              >
                {end
                  ? "Explore the five layers"
                  : "Skip the game and explore the five layers"}{" "}
                →
              </button>
            </section>
          </div>
        )}
        <footer>
          {saved
            ? "Progress saves in this browser and may be visible on shared devices."
            : "Storage unavailable. Progress lasts until you refresh."}{" "}
          This self-assessment cannot explain a rejection. Competition and open
          roles also affect outcomes.
        </footer>
      </main>
    </div>
  );
}
