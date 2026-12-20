import Link from "next/link";
import type { ReactElement, ReactNode } from "react";
import { BoardShowcase } from "@/components/shared/board-showcase";

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>): ReactElement {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="relative">
        <Link
          href="/"
          className="absolute left-6 top-6 z-10 font-display text-xl font-semibold tracking-tight text-royal-ivory transition hover:text-royal-gold"
        >
          RoyalChess
        </Link>
        {children}
      </div>
      <aside className="relative hidden items-center justify-center overflow-hidden border-l border-[color:var(--border-subtle)] bg-[color:var(--bg-surface)] lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,var(--gold-glow),transparent_70%)]" />
        <div className="relative w-full max-w-[520px] space-y-10 px-12">
          <BoardShowcase />
          <p className="text-center font-display text-2xl italic text-royal-ivory">
            Le serveur a toujours raison.
            <span className="mt-2 block font-sans text-sm not-italic text-royal-muted">
              Chaque coup est rejoué et vérifié côté serveur avant d&apos;être joué.
            </span>
          </p>
        </div>
      </aside>
    </div>
  );
}
