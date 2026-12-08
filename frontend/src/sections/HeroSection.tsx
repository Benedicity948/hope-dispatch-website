import hopeMobileAppSample from "../../assets/hope-mobile-app-sample.jpeg";
import { ButtonLink, Container, Eyebrow, Icon } from "../components/ui";

export default function HeroSection() {
  return (
    <section
      className="relative bg-[radial-gradient(ellipse_at_80%_42%,#e9f2ff_0%,transparent_43%),linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]"
      id="top"
    >
      <Container className="grid items-center gap-9 pb-12 pt-12 sm:pt-16 lg:min-h-[590px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:pb-10 lg:pt-12">
        <div className="relative z-10">
          <Eyebrow>Designed for the Lagos pilot</Eyebrow>
          <h1 className="max-w-[620px] font-display text-[clamp(2.65rem,6.1vw,4.5rem)] font-bold leading-[1.07] tracking-[-0.06em] text-hope-navy">
            Care moves better{" "}
            <span className="text-hope-blue">when we move together.</span>
          </h1>
          <p className="mt-5 max-w-[500px] text-sm leading-7 text-hope-muted sm:text-base">
            HOPE is being developed to connect people seeking help, hospital teams,
            dispatch and ambulance crews in one coordinated transfer journey.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="#platform">Explore the platform</ButtonLink>
            <a
              className="text-[13px] font-bold text-hope-navy transition hover:text-hope-blue"
              href="#workflow"
            >
              See the planned workflow
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-[10px] font-semibold text-slate-500 sm:text-[11px]">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-hope-blue ring-4 ring-blue-50" />
              Designed for one connected journey
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-hope-blue ring-4 ring-blue-50" />
              Updates linked to staff accounts
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-x-5 inset-y-8 rotate-[-8deg] rounded-[50%] border border-blue-200/50"
          />
          <figure className="relative overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_28px_70px_-30px_rgba(16,37,77,0.3)]">
            <img
              alt="Illustrative HOPE app concept showing public, hospital and dispatch experiences"
              className="h-auto w-full"
              height="853"
              src={hopeMobileAppSample}
              width="1280"
            />
            <figcaption className="flex items-center gap-3 border-t border-slate-100 px-4 py-3.5 sm:px-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-hope-blue">
                <Icon className="h-5 w-5" name="heart" />
              </span>
              <span>
                <strong className="block text-[11px] font-bold text-hope-navy">
                  Early product concept
                </strong>
                <small className="mt-0.5 block text-[10px] text-slate-600">
                Illustrative design · not a live service
                </small>
              </span>
            </figcaption>
          </figure>
          <span
            aria-hidden="true"
            className="absolute left-[-10px] top-[18%] h-3 w-3 rounded-full border-[3px] border-white bg-hope-red shadow"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[24%] right-[-8px] h-2.5 w-2.5 rounded-full border-2 border-white bg-hope-blue shadow"
          />
        </div>
      </Container>

      <Container className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 py-4 text-[9px] font-semibold tracking-wide text-slate-500 sm:text-[10px]">
        <span className="font-bold tracking-[0.12em] text-hope-navy">PLANNED PILOT</span>
        <span aria-hidden="true" className="hidden h-px w-9 bg-blue-200 sm:block" />
        <span>Public experience</span>
        <span className="text-hope-red">·</span>
        <span>Hospital transfers</span>
        <span className="text-hope-red">·</span>
        <span>Ambulance response</span>
      </Container>
    </section>
  );
}
