import { Container, Eyebrow, Icon, TextLink } from "../components/ui";
import { hospitalBenefits, transferEvents } from "../data/landing";

export default function HospitalWorkspaceSection() {
  return (
    <section
      className="bg-hope-canvas py-20 sm:py-24"
      id="hospitals"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Designed for each hospital branch</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tighter text-hope-navy sm:text-4xl">
            Care continues across shifts.
          </h2>
          <p className="mt-4 text-sm leading-7 text-hope-muted">
            In the planned workflow, the on-duty charge nurse is the primary contact.
            At shift change, the next authorized nurse signs in with their own account
            and picks up the same transfer updates and handover notes.
          </p>
          <ul className="mt-6 grid gap-3.5">
            {hospitalBenefits.map((benefit) => (
              <li
                className="flex items-start gap-3 text-xs leading-5 text-slate-600"
                key={benefit}
              >
                <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-emerald-100 text-hope-green">
                  <Icon className="h-3 w-3" name="check" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <TextLink href="#workflow">Follow a transfer</TextLink>
          </div>
        </div>

        <div
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-36px_rgba(16,37,77,0.28)]"
          id="hospital-workspace"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <span className="flex items-center gap-2 text-[9px] font-bold tracking-[0.12em] text-slate-500">
              <span className="h-2 w-2 rounded-full bg-hope-green ring-4 ring-emerald-50" />
              TRANSFER WORKSPACE
            </span>
            <span className="rounded-md bg-blue-50 px-2 py-1 text-[8px] font-bold tracking-wider text-hope-blue">
              CONCEPT ONLY
            </span>
          </div>
          <div className="flex items-center gap-3 px-5 py-5 sm:px-6">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-hope-blue">
              <Icon className="h-5 w-5" name="hospital" />
            </span>
            <span>
              <strong className="block text-xs font-bold text-hope-navy">
                Inter-hospital transfer
              </strong>
              <small className="mt-1 block text-[10px] text-slate-500">
                Shared by authorized care teams
              </small>
            </span>
          </div>
          <ol className="mx-5 border-y border-slate-100 py-2 sm:mx-6">
            {transferEvents.map((event) => (
              <li
                className="flex min-h-15.5 items-center gap-3"
                key={event.title}
              >
                <span
                  className={`relative grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                    event.complete
                      ? "bg-emerald-50 text-hope-green"
                      : "border border-slate-300 bg-white"
                  }`}
                >
                  {event.complete ? "✓" : ""}
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-[11px] font-bold text-slate-700">
                    {event.title}
                  </strong>
                  <small className="mt-1 block text-[9px] text-slate-500">
                    {event.detail}
                  </small>
                </span>
                <span
                  className={`rounded px-2 py-1 text-[9px] ${
                    event.complete ? "text-slate-600" : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {event.status}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex items-center gap-3 px-5 py-4 text-[9px] text-slate-500 sm:px-6">
            <span className="flex -space-x-1.5" aria-hidden="true">
              {["R", "A", "H"].map((initial, index) => (
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[8px] font-bold ${
                    index === 0
                      ? "bg-blue-100 text-blue-700"
                      : index === 1
                        ? "bg-rose-100 text-rose-700"
                        : "bg-emerald-100 text-emerald-700"
                  }`}
                  key={initial}
                >
                  {initial}
                </span>
              ))}
            </span>
            Illustrative flow · no live patient data
          </div>
        </div>
      </Container>
    </section>
  );
}
