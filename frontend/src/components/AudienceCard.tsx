import type { Audience } from "../types";
import { Icon } from "./ui";

export default function AudienceCard({
  audience,
  featured = false,
}: {
  audience: Audience;
  featured?: boolean;
}) {
  return (
    <article
      className={`group rounded-2xl border p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-hope-navy/5 sm:p-7 ${
        featured
          ? "border-blue-100 bg-gradient-to-br from-blue-50/70 to-white"
          : "border-slate-200 bg-white"
      }`}
    >
      <span className={`grid h-12 w-12 place-items-center rounded-xl ${audience.tone}`}>
        <Icon className="h-6 w-6" name={audience.icon} />
      </span>
      <p className="mb-2 mt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-hope-blue">
        {audience.label}
      </p>
      <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.04em] text-hope-navy">
        {audience.title}
      </h3>
      <p className="mt-3 min-h-[72px] text-[12px] leading-[1.75] text-hope-muted">
        {audience.description}
      </p>
      <a
        className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold text-hope-navy transition group-hover:text-hope-blue"
        href={audience.link}
      >
        Learn more <span aria-hidden="true" className="text-base text-hope-blue">→</span>
      </a>
    </article>
  );
}
