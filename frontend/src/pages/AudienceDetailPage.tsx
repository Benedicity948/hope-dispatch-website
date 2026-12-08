import type { AudienceDetail } from "../types";
import { Container, Eyebrow } from "../components/ui";
import AudienceConceptPreview from "../components/AudienceConceptPreview";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { pilotStatus } from "../data/landing";

export default function AudienceDetailPage({
  detail,
}: {
  detail: AudienceDetail;
}) {
  return (
    <div className="overflow-x-clip">
      <a
        className="sr-only fixed left-4 top-4 z-50 rounded-lg bg-white px-4 py-3 text-sm font-bold text-hope-navy shadow-lg focus:not-sr-only"
        href="#main-content"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <section
          className="bg-[radial-gradient(ellipse_at_80%_42%,#e9f2ff_0%,transparent_43%),linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]"
          id="top"
        >
          <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
            <div>
              <Eyebrow>{detail.eyebrow}</Eyebrow>
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4rem)] font-bold leading-[1.08] tracking-[-0.06em] text-hope-navy">
                {detail.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-hope-muted sm:text-lg sm:leading-8">
                {detail.intro}
              </p>
              <p className="mt-5 inline-flex rounded-lg border border-blue-100 bg-white/80 px-4 py-3 text-xs font-semibold leading-5 text-hope-navy">
                {pilotStatus.label}. {pilotStatus.notice}
              </p>
            </div>
            <AudienceConceptPreview slug={detail.slug} />
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <Eyebrow>The challenge</Eyebrow>
                <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.04em] text-hope-navy sm:text-3xl">
                  {detail.problemTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-hope-muted">
                  {detail.problemDescription}
                </p>
              </article>

              <article className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
                <Eyebrow>HOPE's planned approach</Eyebrow>
                <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.04em] text-hope-navy sm:text-3xl">
                  {detail.solutionTitle}
                </h2>
                <p className="mt-4 text-sm leading-7 text-hope-muted">
                  {detail.solutionDescription}
                </p>
                <ul className="mt-5 grid gap-3">
                  {detail.solutionPoints.map((point) => (
                    <li
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                      key={point}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hope-blue"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </Container>
        </section>

        <section className="bg-hope-canvas py-12 sm:py-16">
          <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Eyebrow>One connected platform</Eyebrow>
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-hope-navy">
                See how the pieces fit together.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-hope-muted">
                Explore how HOPE is being designed to connect people, hospital
                teams, dispatch and ambulance crews.
              </p>
            </div>
            <a
              className="inline-flex min-h-11 w-fit shrink-0 items-center rounded-lg bg-hope-blue px-5 text-xs font-bold text-white transition hover:bg-blue-700"
              href="./index.html#platform"
            >
              Explore the platform
            </a>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
