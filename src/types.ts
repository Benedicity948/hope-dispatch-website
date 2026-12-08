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
