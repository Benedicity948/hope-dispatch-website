import type { ReactNode } from "react";
import type { AudienceDetail } from "../types";

function ConceptFrame({ children }: { children: ReactNode }) {
  return (
    <figure className="mx-auto w-full max-w-[520px]">
      <div className="rounded-[1.75rem] border border-blue-100 bg-white p-3 shadow-[0_28px_70px_-30px_rgba(16,37,77,0.3)] sm:p-4">
        <div className="rounded-[1.25rem] bg-slate-50 p-4 sm:p-5">{children}</div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-2 text-center text-[10px] font-semibold text-slate-600">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-hope-blue">
          CONCEPT
        </span>
        Illustrative interface only · no live service or patient data
      </figcaption>
    </figure>
  );
}

function PublicPreview() {
  return (
    <ConceptFrame>
      <div className="mx-auto max-w-[280px] rounded-[1.75rem] border-[6px] border-hope-navy bg-white p-4 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-[9px] font-extrabold tracking-[0.16em] text-hope-navy">
            HOPE
          </span>
          <span className="rounded-full bg-blue-50 px-2 py-1 text-[8px] font-bold text-hope-blue">
            PUBLIC CONCEPT
          </span>
        </div>
        <p className="font-display text-lg font-bold text-hope-navy">
          Request support
        </p>
        <p className="mt-1 text-[10px] leading-5 text-slate-600">
          A proposed mobile-first way to share a request and follow updates.
        </p>
        <div className="mt-4 rounded-xl border border-slate-200 p-3">
          <span className="block text-[9px] font-bold uppercase tracking-wide text-slate-600">
            Pickup location
          </span>
          <span className="mt-1 block text-[11px] font-semibold text-hope-navy">
            Shared with your request
          </span>
        </div>
        <div className="mt-3 rounded-xl bg-blue-50 p-3">
          <span className="block text-[9px] font-bold uppercase tracking-wide text-hope-blue">
            Request updates
          </span>
          <span className="mt-1 block text-[11px] font-semibold text-hope-navy">
            Follow the same request journey
          </span>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
          <span className="h-2 w-2 rounded-full bg-hope-blue" />
          <span className="text-[9px] font-semibold text-slate-600">
            Planned connection to dispatch
          </span>
        </div>
      </div>
    </ConceptFrame>
  );
}

function HospitalsPreview() {
  const steps = [
    ["Transfer request", "Referring team"],
    ["Capacity update", "Receiving team"],
    ["Patient acceptance", "Authorized user"],
  ];

  return (
    <ConceptFrame>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <span className="text-[9px] font-extrabold tracking-[0.12em] text-hope-navy">
            HOSPITAL WORKSPACE
          </span>
          <span className="rounded bg-blue-50 px-2 py-1 text-[8px] font-bold text-hope-blue">
            CONCEPT
          </span>
        </div>
        <div className="flex items-center gap-3 px-4 py-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-50 text-sm font-bold text-hope-red">
            H
          </span>
          <span>
            <strong className="block text-[11px] text-hope-navy">
              Inter-hospital transfer
            </strong>
            <small className="mt-1 block text-[9px] text-slate-600">
              Shared workspace · individual staff accounts
            </small>
          </span>
        </div>
        <ol className="mx-4 border-y border-slate-100 py-2">
          {steps.map(([title, detail], index) => (
            <li className="flex items-center gap-3 py-3" key={title}>
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-bold ${
                  index < 2
                    ? "bg-blue-50 text-hope-blue"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {index + 1}
              </span>
              <span>
                <strong className="block text-[10px] text-slate-800">
                  {title}
                </strong>
                <small className="mt-1 block text-[9px] text-slate-600">
                  {detail}
                </small>
              </span>
            </li>
          ))}
        </ol>
        <p className="px-4 py-3 text-[9px] font-medium text-slate-600">
          Example workflow · not a live transfer
        </p>
      </div>
    </ConceptFrame>
  );
}

function AmbulancePreview() {
  return (
    <ConceptFrame>
      <div className="space-y-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[9px] font-extrabold tracking-[0.12em] text-hope-navy">
              DISPATCH OFFER
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[8px] font-bold text-emerald-800">
              ELIGIBLE · CONCEPT
            </span>
          </div>
          <p className="mt-4 font-display text-sm font-bold text-hope-navy">
            Crew and equipment match
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[9px]">
            <span className="text-slate-600">Pickup estimate</span>
            <span className="font-semibold text-slate-800">
              Ranked by drive time
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-hope-navy p-4 text-white">
          <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-blue-200">
            Vehicle readiness
          </span>
          <div className="mt-3 flex items-center justify-between gap-3">
            <strong className="text-sm">In turnaround</strong>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[8px] font-bold text-white">
              NOT AVAILABLE
            </span>
          </div>
          <p className="mt-2 text-[10px] leading-5 text-blue-100">
            Cooldown, checklist and crew confirmation come before return to service.
          </p>
        </div>
      </div>
    </ConceptFrame>
  );
}

export default function AudienceConceptPreview({
  slug,
}: {
  slug: AudienceDetail["slug"];
}) {
  switch (slug) {
    case "public":
      return <PublicPreview />;
    case "hospitals":
      return <HospitalsPreview />;
    case "ambulance-teams":
      return <AmbulancePreview />;
  }
}
