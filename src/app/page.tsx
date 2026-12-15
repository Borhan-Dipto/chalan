export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl min-w-0 flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Chalan</h1>
      <p className="text-neutral-700 dark:text-neutral-300">
        Bilingual invoice and delivery challan generator for Bangladeshi online shops — under
        construction. See{" "}
        <a href="https://github.com/Borhan-Dipto/chalan/blob/main/ROADMAP.md" className="underline">
          ROADMAP.md
        </a>{" "}
        for progress.
      </p>
    </main>
  );
}
