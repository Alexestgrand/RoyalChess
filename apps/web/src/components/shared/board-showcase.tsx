import type { ReactElement } from "react";
import { cn } from "@/lib/utils";

/**
 * Échiquier statique, décoratif (aria-hidden) : la vitrine de l'accueil et des pages de connexion.
 * La position est celle d'une partie italienne après 6 coups ; le dernier coup est surligné.
 */
const POSITION = [
  "r . b q k . . r",
  "p p p p . p p p",
  ". . n . . n . .",
  ". . b . p . . .",
  ". . B . P . . .",
  ". . P . . N . .",
  "P P . P . P P P",
  "R N B Q . R K .",
];
const LAST_MOVE = new Set(["e1", "g1"]);
const FILES = "abcdefgh";

export function BoardShowcase({ className }: Readonly<{ className?: string }>): ReactElement {
  return (
    <div aria-hidden className={cn("relative aspect-square w-full", className)}>
      <div className="grid h-full w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-[4px] shadow-[0_0_0_8px_var(--bg-elevated),0_0_0_9px_var(--border-gold),0_60px_120px_-30px_rgba(0,0,0,0.9)]">
        {POSITION.flatMap((row, r) =>
          row.split(" ").map((ch, f) => {
            const sq = `${FILES[f]}${8 - r}`;
            const light = (r + f) % 2 === 0;
            const piece = ch === "." ? null : `${ch === ch.toUpperCase() ? "w" : "b"}${ch.toUpperCase()}`;
            return (
              <div
                key={sq}
                className={cn(
                  "relative flex items-center justify-center",
                  light ? "bg-royal-board-light" : "bg-royal-board-dark",
                )}
              >
                {LAST_MOVE.has(sq) ? <span className="absolute inset-0 bg-[color:var(--royal-board-selected)] opacity-70" /> : null}
                {piece ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/pieces/classic/${piece}.svg`} alt="" className="relative size-[88%] select-none" draggable={false} />
                ) : null}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
