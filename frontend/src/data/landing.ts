import type { Audience, TransferEvent, WorkflowStage } from "../types";

export const navigationLinks = [
  { label: "The platform", href: "#platform" },
  { label: "For hospitals", href: "#hospitals" },
  { label: "How it works", href: "#workflow" },
];

export const pilotStatus = {
  label: "Lagos pilot in development",
  notice: "Public requests are not yet accepted.",
  disclaimer:
    "This website is not an emergency service. Do not share patient or location information here.",
  privacyNote:
    "This site has no request form. Details about any future request service will be shared once confirmed.",
};

export const audiences: Audience[] = [
  {
    label: "For the public",
    title: "Help, with a clearer next step.",
    description:
      "The planned mobile experience is designed to let people request help, share a pickup location and follow updates on their own request.",
    icon: "public",
    tone: "bg-blue-50 text-hope-blue",
    link: "./public.html",
  },
  {
    label: "For hospitals",
    title: "A shared workspace. Individual logins.",
    description:
      "The planned hospital workspace gives staff individual accounts, role-based access and handovers that follow the shift.",
    icon: "hospital",
    tone: "bg-rose-50 text-hope-red",
    link: "./hospitals.html",
  },
  {
    label: "For ambulance teams",
    title: "Clear offers. Safer readiness.",
    description:
      "The planned crew experience supports suitable trip offers, vehicle status updates and readiness confirmation before a unit returns to service.",
    icon: "ambulance",
    tone: "bg-emerald-50 text-hope-green",
    link: "./ambulance-teams.html",
  },
];

export const hospitalBenefits = [
  "Hospital administrators can invite staff and manage access.",
  "Referring and receiving teams have distinct actions.",
  "The design gives HOPE dispatch a full transfer timeline.",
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
    title: "A request is shared",
    description:
      "The planned workflow lets a person or hospital team share transfer details and transport requirements.",
    visual: "request",
  },
  {
    number: "02",
    title: "Dispatch reviews options",
    description:
      "Dispatch is designed to review eligible units, consider estimated driving time and confirm an assignment.",
    visual: "dispatch",
  },
  {
    number: "03",
    title: "Teams complete handover",
    description:
      "The design records handover events and keeps a vehicle unavailable until cooldown and readiness checks are complete.",
    visual: "handover",
  },
];

export const readinessSteps = [
  {
    title: "Handover complete",
    description:
      "The planned system records the handover time and starts the provider's configured minimum cooldown.",
  },
  {
    title: "Turnaround in progress",
    description:
      "The crew can complete a readiness checklist while dispatch sees the estimated ready time.",
  },
  {
    title: "Crew confirms ready",
    description:
      "The design keeps a unit unavailable until the minimum time, checklist and crew confirmation are complete.",
  },
];
