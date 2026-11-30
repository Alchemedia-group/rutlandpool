"use client";

import { useState } from "react";
import type { TournamentRound } from "@/lib/tournamentsData";

export function TournamentBracket({ rounds }: { rounds: TournamentRound[] }) {
  const [tab, setTab] = useState<"singles" | "doubles">("singles");
  const [roundIdx, setRoundIdx] = useState(rounds.length - 1);
  const round = rounds[roundIdx];
  const { singles, doubles } = round;
  const singlesPlayers = singles.reduce((n, t) => n + (t.bye ? 1 : 2), 0);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Round">
        {rounds.map((r, i) => (
          <TabButton key={r.name} active={i === roundIdx} onClick={() => setRoundIdx(i)}>
            {r.name}
          </TabButton>
        ))}
      </div>

      <div className="mt-3 flex gap-2" role="tablist" aria-label="Tournament">
        <TabButton active={tab === "singles"} onClick={() => setTab("singles")} subtle>
          Singles <span className="font-normal opacity-70">· {singles.length}</span>
        </TabButton>
        <TabButton active={tab === "doubles"} onClick={() => setTab("doubles")} subtle>
          Doubles <span className="font-normal opacity-70">· {doubles.length}</span>
        </TabButton>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-b border-ink/10 pb-2">
        <h2 className="font-display text-lg font-bold">
          {tab === "singles" ? "Singles" : "Doubles"} · {round.name}
        </h2>
        <span className="text-sm text-ink/50">
          {tab === "singles" ? `${singlesPlayers} players` : `${doubles.length * 2} pairs`}
        </span>
      </div>

      {tab === "singles" ? (
        <ul className="divide-y divide-ink/10">
          {singles.map((tie, i) => (
            <TieRow
              key={tie.id}
              num={i + 1}
              a={tie.player1}
              b={tie.player2}
              bye={tie.bye}
              winner={tie.winner}
              score={tie.score}
            />
          ))}
        </ul>
      ) : (
        <ul className="divide-y divide-ink/10">
          {doubles.map((tie, i) => (
            <TieRow
              key={tie.id}
              num={i + 1}
              a={tie.pair1.join(" & ")}
              b={tie.pair2.join(" & ")}
              winner={tie.winner}
              score={tie.score}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  subtle,
  children,
}: {
  active: boolean;
  onClick: () => void;
  subtle?: boolean;
  children: React.ReactNode;
}) {
  const activeClass = subtle
    ? "border-felt-dark bg-felt-dark/10 text-felt-dark"
    : "border-felt-dark bg-felt-dark text-white";
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded border px-4 py-1.5 font-display text-sm font-bold transition ${
        active
          ? activeClass
          : "border-ink/15 text-ink/60 hover:border-felt-dark hover:text-felt-dark"
      }`}
    >
      {children}
    </button>
  );
}

function TieRow({
  num,
  a,
  b,
  bye,
  winner,
  score,
}: {
  num: number;
  a: string;
  b?: string;
  bye?: boolean;
  winner?: 1 | 2;
  score?: string;
}) {
  if (bye) {
    return (
      <li className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
        <span className="w-5 shrink-0 text-xs font-semibold text-ink/40">{num}</span>
        <span className="min-w-0 flex-1 basis-32 font-bold text-felt-dark">{a}</span>
        <span className="ml-auto shrink-0 rounded border border-gold px-3 py-1 font-display text-xs font-bold text-gold">
          Bye
        </span>
      </li>
    );
  }

  const nameClass = (side: 1 | 2) =>
    winner === undefined
      ? "font-medium"
      : winner === side
        ? "font-bold text-felt-dark"
        : "font-medium text-ink/40 line-through";

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
      <span className="w-5 shrink-0 text-xs font-semibold text-ink/40">{num}</span>
      <span className={`min-w-0 flex-1 basis-32 ${nameClass(1)}`}>{a}</span>
      <span className="shrink-0 font-display text-xs font-bold lowercase text-gold">v</span>
      <span className={`min-w-0 flex-1 basis-32 text-right sm:text-left ${nameClass(2)}`}>{b}</span>
      {winner === undefined ? (
        <span className="ml-auto shrink-0 rounded border border-ink/15 px-3 py-1 font-display text-xs font-bold text-ink/30">
          To play
        </span>
      ) : (
        <span className="ml-auto shrink-0 rounded border border-felt-dark bg-felt-dark px-3 py-1 font-display text-xs font-bold text-white">
          {score ? `Won ${score}` : "Played"}
        </span>
      )}
    </li>
  );
}
