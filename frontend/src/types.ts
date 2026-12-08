export type IconName = "public" | "hospital" | "ambulance" | "heart" | "check";

export type WorkflowVisual = "request" | "dispatch" | "handover";

export interface Audience {
  label: string;
  title: string;
  description: string;
  icon: IconName;
  tone: string;
  link: string;
}

export interface AudienceDetail {
  slug: "public" | "hospitals" | "ambulance-teams";
  label: string;
  eyebrow: string;
  title: string;
  intro: string;
  problemTitle: string;
  problemDescription: string;
  solutionTitle: string;
  solutionDescription: string;
  solutionPoints: string[];
}

export interface WorkflowStage {
  number: string;
  title: string;
  description: string;
  visual: WorkflowVisual;
}

export interface TransferEvent {
  title: string;
  detail: string;
  status: string;
  complete: boolean;
}
