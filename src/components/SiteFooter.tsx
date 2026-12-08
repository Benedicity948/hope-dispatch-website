import { Brand, Container } from "./ui";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <Container className="flex flex-wrap items-center justify-between gap-5 py-6">
        <Brand />
        <p className="text-[10px] text-slate-500">
          Connecting hospitals. Saving time. Saving lives.
        </p>
        <a className="text-[10px] font-bold text-hope-blue" href="#top">
          Back to top ↑
        </a>
      </Container>
    </footer>
  );
}
