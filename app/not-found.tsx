import Link from "next/link";

export default function NotFound() {
  return (
    <main className="paper-shell flex min-h-screen items-center justify-center px-5">
      <section className="w-full max-w-4xl border-y print-rule py-10">
        <p className="font-mono text-[11px] uppercase tracking-news text-[rgba(11,11,11,0.66)]">
          ARCHIVE INTROUVABLE
        </p>
        <h1 className="ink-bleed mt-6 font-display text-8xl uppercase leading-[0.86] md:text-[10rem]">
          404
        </h1>
        <p className="mt-6 max-w-xl font-type text-lg uppercase leading-8 text-[rgba(11,11,11,0.72)]">
          Cette page a quitté le registre. Elle n'a laissé qu'une trace d'encre.
        </p>
        <Link
          href="/"
          className="type-button mt-8 inline-flex bg-[#0b0b0b] px-7 py-4 font-mono text-[11px] uppercase tracking-news text-[#efe7dc]"
        >
          RETOUR AU JOURNAL
        </Link>
      </section>
    </main>
  );
}
