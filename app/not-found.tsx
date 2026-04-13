import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center pt-32">
      <Container>
        <div className="rounded-3xl border border-white/10 bg-[#07142c] p-8 text-center sm:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Erro 404</p>
          <h1 className="mt-4 font-heading text-4xl text-white sm:text-6xl">Página não encontrada</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            A página que você tentou acessar não está disponível. Volte para a home e continue navegando pelo showroom da Justi Tratores.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/">Voltar para a home</Button>
            <Link href="/contato" className="inline-flex items-center text-sm font-semibold text-white/80 hover:text-[var(--accent)]">
              Falar com atendimento
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

