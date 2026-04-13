"use client";

import { schemaTypes } from "@/cms/sanity/schemas";
import { NextStudio } from "next-sanity/studio";
import { structureTool } from "sanity/structure";

export default function StudioPage() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() ?? "";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
  const isProjectIdValid = /^[a-z0-9]+$/.test(projectId);

  if (!isProjectIdValid) {
    return (
      <main className="min-h-screen bg-[#050d1d] px-6 py-12 text-white">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#07142c] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5a900]">Sanity Studio</p>
          <h1 className="mt-4 text-3xl font-semibold">Configuracao pendente</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            O painel CMS precisa de um <code className="rounded bg-black/30 px-1 py-0.5">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
            valido no arquivo <code className="rounded bg-black/30 px-1 py-0.5">.env.local</code>.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/80">
            <p>Exemplo:</p>
            <pre className="mt-2 overflow-x-auto text-xs text-white/70">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=seuProjectId
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-10-01`}
            </pre>
          </div>
          <p className="mt-6 text-sm text-white/65">Depois de salvar, reinicie o servidor com `npm run dev`.</p>
        </div>
      </main>
    );
  }

  return (
    <NextStudio
      config={{
        name: "default",
        title: "Justi Tratores CMS",
        projectId,
        dataset,
        basePath: "/studio",
        plugins: [structureTool()],
        schema: { types: schemaTypes },
      }}
    />
  );
}
