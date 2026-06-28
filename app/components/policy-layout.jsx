import { Footer, PolicyHeader } from "./site-chrome";

export function PolicyLayout({ eyebrow, title, updated = "2026. június 27.", children }) {
  return (
    <>
      <PolicyHeader />
      <main className="bg-paper">
        <article className="container-page policy-content py-16 sm:py-24">
          <p className="eyebrow text-sage">{eyebrow}</p>
          <h1 className="display-title mt-4 max-w-[15ch] text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[1.02]">{title}</h1>
          <p className="mt-5 text-sm text-charcoal/55">Utolsó frissítés: {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}

