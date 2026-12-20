import Link from "next/link";
import type { ReactElement } from "react";
import { BoardShowcase } from "@/components/shared/board-showcase";

const FACTS = [
  { value: "4", label: "cadences, du bullet au rapide" },
  { value: "Glicko-2", label: "un classement par cadence" },
  { value: "Stockfish", label: "l'analyse après chaque partie" },
] as const;

function SeatCard({ name, clock, active }: Readonly<{ name: string; clock: string; active?: boolean }>): ReactElement {
  return (
    <div
      className={
        "flex items-center justify-between gap-6 rounded-lg border bg-[color:var(--bg-surface)]/95 px-4 py-2.5 shadow-[var(--shadow-card)] backdrop-blur " +
        (active ? "border-[color:var(--border-gold-bright)]" : "border-[color:var(--border-default)]")
      }
    >
      <span className="text-sm font-medium text-royal-ivory">{name}</span>
      <span className={"font-mono text-base tabular-nums " + (active ? "text-[color:var(--gold-bright)]" : "text-royal-muted")}>{clock}</span>
    </div>
  );
}

export function HomeLanding(): ReactElement {
  return (
    <div className="grid min-h-[calc(100dvh-8rem)] items-center gap-14 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
      <div className="space-y-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold-muted)]">
          Échecs en ligne · temps réel
        </p>
        <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight text-royal-ivory md:text-7xl">
          Jouez vite.
          <br />
          Jouez <span className="italic text-[color:var(--gold-bright)]">juste</span>.
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-royal-muted">
          Un adversaire de votre niveau en quelques secondes, une partie en temps réel, et chaque coup vérifié par le
          serveur : modifier la page ne fait gagner personne.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/register"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-royal-gold px-8 font-medium text-royal-bg transition hover:bg-[color:var(--gold-bright)]"
          >
            Créer un compte
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-[color:var(--border-gold)] px-8 font-medium text-royal-ivory transition hover:border-[color:var(--border-gold-bright)] hover:text-[color:var(--gold-bright)]"
          >
            J&apos;ai déjà un compte
          </Link>
        </div>
        <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-[color:var(--border-subtle)] pt-6">
          {FACTS.map((f) => (
            <div key={f.value} className="space-y-1">
              <dt className="font-display text-2xl font-semibold text-royal-ivory">{f.value}</dt>
              <dd className="text-xs leading-snug text-royal-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mx-auto w-full max-w-[560px] px-4 py-10">
        <div className="absolute -top-1 right-8 z-10 w-56">
          <SeatCard name="Rival_42" clock="4:12" />
        </div>
        <BoardShowcase />
        <div className="absolute -bottom-1 left-8 z-10 w-56">
          <SeatCard name="Vous" clock="4:37" active />
        </div>
      </div>
    </div>
  );
}
