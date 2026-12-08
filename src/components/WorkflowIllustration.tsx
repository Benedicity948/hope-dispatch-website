import type { WorkflowVisual } from "../types";

export default function WorkflowIllustration({ type }: { type: WorkflowVisual }) {
  return (
    <div
      aria-hidden="true"
      className="relative col-start-2 mb-4 flex h-28 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-blue-50/70 to-white"
    >
      {type === "request" && (
        <div className="flex -rotate-6 items-center">
          <span className="h-5 w-5 rounded-full border-[5px] border-blue-100 bg-hope-blue" />
          <span className="w-28 border-t-2 border-dashed border-blue-300" />
          <span className="h-5 w-5 rounded-full border-[5px] border-rose-100 bg-hope-red" />
        </div>
      )}
      {type === "dispatch" && (
        <>
          <span className="h-[72px] w-[72px] rounded-full border border-dashed border-blue-300" />
          <span className="absolute h-7 w-7 rounded-full border-[7px] border-blue-100 bg-hope-blue" />
          <span className="absolute left-[calc(50%-40px)] top-6 h-3 w-3 rounded-full border-2 border-white bg-hope-red shadow" />
          <span className="absolute bottom-6 right-[calc(50%-39px)] h-3 w-3 rounded-full border-2 border-white bg-hope-green shadow" />
          <span className="absolute right-[calc(50%-28px)] top-5 h-3 w-3 rounded-full border-2 border-white bg-hope-blue shadow" />
        </>
      )}
      {type === "handover" && (
        <>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-emerald-200 bg-emerald-50 text-lg font-bold text-hope-green">
            ✓
          </span>
          <span className="ml-4 h-8 w-24 bg-[repeating-linear-gradient(to_bottom,#d5deeb_0_2px,transparent_2px_10px)]" />
        </>
      )}
    </div>
  );
}
