import { Navbar } from "@/components/shared/navbar";
import type { ReactElement, ReactNode } from "react";

export default function AnalysisLayout({ children }: Readonly<{ children: ReactNode }>): ReactElement {
  return (
    <div className="mx-auto flex min-h-dvh max-w-7xl flex-col gap-6 px-4 py-6 md:px-6">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
