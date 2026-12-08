import { Container, SectionIntro } from "../components/ui";
import WorkflowIllustration from "../components/WorkflowIllustration";
import { workflowStages } from "../data/landing";

export default function TransferWorkflowSection() {
  return (
    <section className="py-20 sm:py-24" id="workflow">
      <Container>
        <SectionIntro
          description="This is a concept for the Lagos pilot, not a live transfer service."
          eyebrow="Planned workflow"
          title="From the first request to a safe handover."
        />
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {workflowStages.map((stage) => (
            <article
              className="grid grid-cols-[34px_1fr] gap-x-3"
              key={stage.number}
            >
              <span className="pt-1 text-[11px] font-extrabold tracking-widest text-hope-blue">
                {stage.number}
              </span>
              <WorkflowIllustration type={stage.visual} />
              <h3 className="col-start-2 font-display text-base font-bold tracking-tight text-hope-navy">
                {stage.title}
              </h3>
              <p className="col-start-2 mt-2 text-xs leading-6 text-hope-muted">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
