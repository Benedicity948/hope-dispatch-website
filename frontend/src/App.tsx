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
      <SiteHeader />
      <main>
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
