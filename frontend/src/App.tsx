import AudienceSection from "./sections/AudienceSection";
import HeroSection from "./sections/HeroSection";
import HospitalWorkspaceSection from "./sections/HospitalWorkspaceSection";
import PilotSection from "./sections/PilotSection";
import ReadinessSection from "./sections/ReadinessSection";
import TransferWorkflowSection from "./sections/TransferWorkflowSection";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

export default function App() {
  return (
    <div className="overflow-x-clip">
      <a
        className="sr-only fixed left-4 top-4 z-50 rounded-lg bg-white px-4 py-3 text-sm font-bold text-hope-navy shadow-lg focus:not-sr-only"
        href="#main-content"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AudienceSection />
        <HospitalWorkspaceSection />
        <TransferWorkflowSection />
        <ReadinessSection />
        <PilotSection />
      </main>
      <SiteFooter />
    </div>
  );
}
