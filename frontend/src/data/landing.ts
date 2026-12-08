import type { Audience, TransferEvent, WorkflowStage } from "../types";

export const navigationLinks = [
  { label: "The platform", href: "#platform" },
  { label: "For hospitals", href: "#hospitals" },
  { label: "How it works", href: "#workflow" },
];

export const audiences: Audience[] = [
  {
    label: "For the public",
    title: "Help, with a clearer next step.",
    description:
      "Request assistance, share a pickup location and follow updates on your own request from a mobile-first experience.",
    icon: "public",
    tone: "bg-blue-50 text-hope-blue",
    link: "#workflow",
  },
  {
    label: "For hospitals",
    title: "A shared workspace. Individual logins.",
    description:
      "Nurses work from the same branch workspace with personal accounts, role-based access and handovers that follow the shift.",
    icon: "hospital",
    tone: "bg-rose-50 text-hope-red",
    link: "#hospital-workspace",
  },
  {
    label: "For ambulance teams",
    title: "Clear offers. Safer readiness.",
    description:
      "Crews receive suitable offers, update vehicle status and confirm readiness before returning to service.",
    icon: "ambulance",
    tone: "bg-emerald-50 text-hope-green",
    link: "#readiness",
  },
];

export const hospitalBenefits = [
  "Matrons invite staff and manage access.",
  "Referring and receiving teams have distinct actions.",
  "HOPE dispatch sees the full transfer timeline.",
];

export const transferEvents: TransferEvent[] = [
  {
    title: "Transfer requested",
    detail: "Referring charge nurse",
    status: "Recorded",
    complete: true,
  },
  {
    title: "Capacity updated",
    detail: "Receiving hospital team",
    status: "Recorded",
    complete: true,
  },
  {
    title: "Patient-specific acceptance",
    detail: "Authorized receiving user",
    status: "Pending",
    complete: false,
  },
];

export const workflowStages: WorkflowStage[] = [
  {
    number: "01",
    title: "A request comes in",
    description:
      "A person or hospital team shares the transfer details and the transport requirements.",
    visual: "request",
  },
  {
    number: "02",
    title: "Dispatch coordinates",
    description:
      "Eligible units are matched to the request. Dispatch reviews estimated driving time and confirms assignment.",
    visual: "dispatch",
  },
  {
    number: "03",
    title: "Teams hand over",
    description:
      "Events are recorded, and a vehicle returns to service only after cooldown and readiness checks.",
    visual: "handover",
  },
];

export const readinessSteps = [
  {
    title: "Handover complete",
    description:
      "The server records the time and starts the provider's configured minimum cooldown.",
  },
  {
    title: "Turnaround in progress",
    description:
      "The crew sees the readiness checklist. Dispatch sees the estimated ready time.",
  },
  {
    title: "Crew confirms ready",
    description:
      "Eligibility resumes only after the minimum time, checklist and crew confirmation.",
  },
];
