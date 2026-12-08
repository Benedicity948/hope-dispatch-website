import type { ReactNode } from "react";
import hopeMark from "../../assets/hope-mark.jpg";
import type { IconName } from "../types";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    public: (
      <>
        <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />
        <path d="M12 8v7m-3.5-3.5h7" />
      </>
    ),
    hospital: (
      <>
        <path d="M3 21V5h12v16M15 10h6v11M2 21h20" />
        <path d="M7 9h4m-2-2v4m-3 5h2m3 0h2m-5 5h2m3 0h2" />
      </>
    ),
    ambulance: (
      <>
        <path d="M3 13V7h11v10H3v-4Zm11-3h4l3 3v4h-7v-7Z" />
        <path d="M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      </>
    ),
    heart: (
      <path d="M20.8 8.6c0 4.1-8.8 10.1-8.8 10.1S3.2 12.7 3.2 8.6a4.2 4.2 0 0 1 7.5-2.5 4.2 4.2 0 0 1 7.5 2.5Z" />
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 20 20"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h11m-5-5 5 5-5 5" />
    </svg>
  );
}

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="HOPE Dispatch Services home"
      className="inline-flex items-center gap-2"
      href="./index.html#top"
    >
      <img
        alt=""
        className="h-12 w-12 object-contain"
        height="181"
        src={hopeMark}
        width="178"
      />
      <span className="grid gap-0.5">
        <span
          className={`font-display text-[23px] font-extrabold leading-none tracking-[0.16em] ${
            inverse ? "text-white" : "text-hope-navy"
          }`}
        >
          HOPE
        </span>
        <span
          className={`text-[8px] font-bold tracking-[0.12em] ${
            inverse ? "text-blue-100" : "text-slate-500"
          }`}
        >
          DISPATCH SERVICES
        </span>
      </span>
    </a>
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-4 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
        light ? "text-blue-200" : "text-hope-blue"
      }`}
    >
      <span
        className={`h-0.5 w-5 rounded-full ${light ? "bg-rose-300" : "bg-hope-red"}`}
      />
      {children}
    </p>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light";
}) {
  const variantClasses = {
    primary:
      "bg-hope-blue text-white shadow-xl shadow-blue-900/15 hover:bg-blue-700",
    light: "bg-white text-hope-navy hover:bg-blue-50",
  };

  return (
    <a
      className={`inline-flex min-h-12 w-fit items-center gap-3 rounded-lg px-5 text-xs font-bold transition hover:-translate-y-0.5 ${variantClasses[variant]}`}
      href={href}
    >
      {children}
      <ArrowIcon className="h-4 w-4" />
    </a>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      className="inline-flex items-center gap-2 text-xs font-bold text-hope-blue transition hover:text-blue-800"
      href={href}
    >
      {children}
      <ArrowIcon className="h-4 w-4" />
    </a>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-hope-blue">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.05em] text-hope-navy sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-6 text-hope-muted">{description}</p>
      )}
    </div>
  );
}
