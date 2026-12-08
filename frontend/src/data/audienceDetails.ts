import type { AudienceDetail } from "../types";

export const audienceDetails: AudienceDetail[] = [
  {
    slug: "public",
    label: "For the public",
    eyebrow: "A mobile-first experience",
    title: "A clearer next step when you need help.",
    intro:
      "HOPE is planning a public experience that brings a help request, pickup location and updates into one journey connected to dispatch.",
    problemTitle: "In a stressful moment, the next step can be unclear.",
    problemDescription:
      "A person seeking help may need to explain where they are, what kind of assistance they need and how to stay informed. When those details and updates are spread across different conversations, it can be difficult to know whether a request has reached the right team or what happens next.",
    solutionTitle: "One request journey, designed around the person.",
    solutionDescription:
      "The planned mobile experience is intended to let someone share a request and pickup location, then follow updates for that request. Public requests would enter the same HOPE dispatch workflow used to coordinate hospital transfers.",
    solutionPoints: [
      "Share a pickup location as part of a help request.",
      "Follow updates related to your own request.",
      "Connect the request to HOPE dispatch for coordination.",
    ],
  },
  {
    slug: "hospitals",
    label: "For hospitals",
    eyebrow: "One workspace per hospital branch",
    title: "Keep transfer details together across shifts.",
    intro:
      "HOPE is designed to give each hospital branch a shared workspace while every staff member keeps their own login and permissions.",
    problemTitle: "Transfers cross teams, roles and shift changes.",
    problemDescription:
      "A transfer involves a referring team, a receiving team and dispatch. Staff need to distinguish a receiving hospital's general capacity from its decision to accept a specific patient. When updates are passed between shifts, the incoming nurse also needs a reliable handover and a clear record of who did what.",
    solutionTitle: "A shared workspace with clear, attributed actions.",
    solutionDescription:
      "A HOPE administrator would create the hospital workspace and invite its administrator. That administrator could then invite staff, set access and remove it when someone leaves. Each nurse would sign in individually, while authorized teams share the transfer's relevant updates.",
    solutionPoints: [
      "Give each hospital branch one workspace with individual staff accounts.",
      "Keep capacity updates separate from patient-specific acceptance.",
      "Allow only hospital-authorized users to record acceptance.",
      "Carry pending transfers and handover notes across shifts, with an activity timeline for dispatch.",
    ],
  },
  {
    slug: "ambulance-teams",
    label: "For ambulance teams",
    eyebrow: "Dispatch offers and vehicle readiness",
    title: "Match the right unit—and confirm it is ready.",
    intro:
      "HOPE's planned crew and dispatch workflows are designed to account for transport requirements, estimated driving time and post-handover readiness.",
    problemTitle: "The nearest ambulance is not always the right or ready unit.",
    problemDescription:
      "A unit needs the crew and equipment required for a request, and dispatch needs a useful estimate of its journey to pickup. After a handover, a vehicle may still need turnaround time. Treating it as available too soon—or committing it to overlapping trips—can disrupt coordination.",
    solutionTitle: "Match, offer, confirm, then return to service.",
    solutionDescription:
      "The planned workflow would filter for eligible units and rank them by estimated driving time, using current location and traffic when available. A provider would confirm the vehicle, crew and pickup estimate before assignment. After handover, the vehicle would remain unavailable until its minimum cooldown, readiness checklist and crew confirmation are complete.",
    solutionPoints: [
      "Match requests against the required crew and equipment.",
      "Rank eligible units by estimated driving time to pickup.",
      "Record the provider's confirmation or decline before moving to another offer.",
      "Enforce cooldown and readiness per vehicle so a unit cannot be committed to overlapping trips.",
    ],
  },
];
