import { ButtonLink, Container, Eyebrow } from "../components/ui";
import { pilotStatus } from "../data/landing";

export default function PilotSection() {
  return (
    <section className="pb-16 pt-6 sm:pb-20" id="pilot">
      <Container className="relative flex flex-col gap-7 overflow-hidden rounded-2xl bg-gradient-to-br from-[#102956] to-[#164786] px-7 py-9 shadow-xl shadow-blue-950/10 sm:px-11 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-[440px] w-[340px] rotate-[-30deg] rounded-[50%] border border-white/10"
        />
        <div className="relative z-10 max-w-xl">
          <Eyebrow light>{pilotStatus.label}</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.05em] text-white sm:text-4xl">
            Better transfers.
            <br />
            <span className="text-blue-200">Brighter outcomes.</span>
          </h2>
          <p className="mt-3 max-w-md text-xs leading-6 text-blue-100/85">
            HOPE is being developed as a coordinated platform for public requests,
            hospital transfers, dispatch and ambulance crews. {pilotStatus.notice}
          </p>
        </div>
        <div className="relative z-10">
          <ButtonLink href="#workflow" variant="light">
            See the planned workflow
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
