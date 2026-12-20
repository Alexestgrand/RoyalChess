import { AnalysisPageClient } from "@/components/analysis/analysis-page-client";

export default async function AnalysisPage({
  params,
}: Readonly<{
  params: Promise<{ gameId: string }>;
}>): Promise<React.ReactElement> {
  const { gameId } = await params;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-royal-ivory">
          Analyse <span className="text-[color:var(--gold-bright)]">Stockfish</span>
        </h1>
        <p className="mt-1 text-sm text-royal-muted">La partie rejouée coup par coup, avec l&apos;évaluation du moteur.</p>
      </div>
      <AnalysisPageClient gameId={gameId} />
    </div>
  );
}
