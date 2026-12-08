import { Brand, Container } from "./ui";
import { pilotStatus } from "../data/landing";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <Container className="flex flex-wrap items-center justify-between gap-5 py-6">
        <Brand />
        <div className="max-w-2xl text-[10px] leading-5 text-slate-600">
          <p className="font-semibold text-hope-navy">{pilotStatus.label}. {pilotStatus.notice}</p>
          <p>{pilotStatus.disclaimer}</p>
          <p>{pilotStatus.privacyNote}</p>
        </div>
        <a className="text-[10px] font-bold text-hope-blue" href="./index.html#top">
          Back to top
        </a>
      </Container>
    </footer>
  );
}
