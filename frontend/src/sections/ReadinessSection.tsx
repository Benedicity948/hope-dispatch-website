import { Container, Eyebrow } from "../components/ui";
import { readinessSteps } from "../data/landing";

export default function ReadinessSection() {
  return (
    <section
      className="bg-hope-canvas py-20 sm:py-24"
      id="readiness"
    >
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <Eyebrow>Planned cooldown and return to service</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.05em] text-hope-navy sm:text-4xl">
            Ready means ready.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-hope-muted">
            In the proposed workflow, a completed handover does not immediately make
            a vehicle available. Turnaround and crew-confirmed readiness come first.
          </p>
        </div>
        <ol className="grid gap-5">
          {readinessSteps.map((step, index) => (
            <li
              className="grid grid-cols-[38px_1fr] gap-4"
              key={step.title}
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-full border border-blue-100 bg-white text-[11px] font-bold text-hope-blue shadow-sm">
                {index + 1}
                {index < readinessSteps.length - 1 && (
                  <span className="absolute left-1/2 top-9 h-5 border-l border-dashed border-blue-200" />
                )}
              </span>
              <span className="pt-1">
                <strong className="block text-sm font-bold text-hope-navy">
                  {step.title}
                </strong>
                <small className="mt-1.5 block max-w-lg text-[11px] leading-5 text-hope-muted">
                  {step.description}
                </small>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
