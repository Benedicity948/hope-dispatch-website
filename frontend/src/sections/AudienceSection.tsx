import AudienceCard from "../components/AudienceCard";
import { Container, SectionIntro } from "../components/ui";
import { audiences } from "../data/landing";

export default function AudienceSection() {
  return (
    <section className="py-20 sm:py-24" id="platform">
      <Container>
        <SectionIntro
          centered
          description="HOPE is being designed with separate experiences for each role and a shared view of the transfer for authorized teams."
          eyebrow="One dispatch platform"
          title="Every team has a part to play."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <AudienceCard
              audience={audience}
              featured={index === 1}
              key={audience.label}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
