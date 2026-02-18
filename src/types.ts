export type Category = "Lead" | "Seller" | "Showing";
export type PriorityLabel = "High" | "SLA Risk" | "Medium";
export type DraftType = "SMS" | "Email";
export type ActionStatus = "pending" | "completed";

/** Impact type for left accent and chip styling */
export type ImpactType = "Revenue" | "SLA Risk" | "Attendance" | "Churn";

/** Channel determines CTA label and behavior */
export type ActionChannel = "sms" | "email" | "call";

export interface PriorityAction {
  id: string;
  rank: number;
  title: string;
  category: Category;
  priorityLabel: PriorityLabel;
  confidence: number;
  why: string;
  signals: string[];
  draftType: DraftType;
  draftText: string;
  cta: string;
  status: ActionStatus;
  /** Impact chip label (optional for backward compat) */
  impactType?: ImpactType;
  /** e.g. "2 min" or "Low" / "Med" / "High" */
  effort?: string;
  /** Muted line under reason */
  potentialLift?: string;
  /** Determines CTA behavior and label */
  channel?: ActionChannel;
  /** For call actions: contact details */
  contact?: { name: string; phone: string };
}
