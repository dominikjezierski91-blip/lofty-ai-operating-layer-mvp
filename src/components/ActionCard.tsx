import { useState } from "react";
import type { PriorityAction, ImpactType } from "../types";

const IMPACT_ACCENT: Record<ImpactType, string> = {
  Revenue: "border-l-[#2F6BFF]",
  "SLA Risk": "border-l-red-500",
  Attendance: "border-l-violet-500",
  Churn: "border-l-amber-500",
};

const IMPACT_CHIP: Record<ImpactType, string> = {
  Revenue: "bg-blue-50 text-[#2F6BFF] border-blue-200",
  "SLA Risk": "bg-red-50 text-red-700 border-red-200",
  Attendance: "bg-violet-50 text-violet-700 border-violet-200",
  Churn: "bg-amber-50 text-amber-700 border-amber-200",
};

function getCtaLabel(action: PriorityAction): string {
  const ch = action.channel;
  if (ch === "call") return "Call now";
  if (ch === "sms") return "Approve & Send SMS";
  if (ch === "email") return "Approve & Send Email";
  return action.cta;
}

interface ActionCardProps {
  action: PriorityAction;
  isRemoving: boolean;
  draftText: string;
  onDraftChange: (text: string) => void;
  onApprove: () => void;
  onShowHow: () => void;
  onCall?: (action: PriorityAction) => void;
}

export default function ActionCard({
  action,
  isRemoving,
  draftText,
  onDraftChange,
  onApprove,
  onShowHow,
  onCall,
}: ActionCardProps) {
  const [expandedWhy, setExpandedWhy] = useState(false);
  const [expandedDraft, setExpandedDraft] = useState(false);

  const impactType = (action.impactType ?? "Revenue") as ImpactType;
  const accentClass = IMPACT_ACCENT[impactType];
  const chipClass = IMPACT_CHIP[impactType];
  const isCallAction = action.channel === "call";
  const showDraftSection = !isCallAction && action.draftText;

  const handlePrimaryClick = () => {
    if (isCallAction && onCall) {
      onCall(action);
    } else {
      onApprove();
    }
  };

  return (
    <div
      className={`group bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden transition-all duration-300 border-l-4 ${accentClass} ${
        isRemoving
          ? "opacity-0 scale-[0.98] translate-y-2"
          : "opacity-100 hover:shadow-md hover:border-slate-300/80"
      }`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          {/* Rank */}
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center text-sm font-semibold">
            {action.rank}
          </span>

          <div className="flex-1 min-w-0">
            {/* Impact row */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {/* Confidence bar */}
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2F6BFF] rounded-full transition-all duration-300"
                    style={{ width: `${action.confidence * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-600">
                  {(action.confidence * 100).toFixed(0)}%
                </span>
              </div>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${chipClass}`}
              >
                {impactType}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                {action.effort ?? "—"}
              </span>
            </div>

            {/* Title & category */}
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-medium text-slate-500">
                {action.category}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  action.priorityLabel === "High"
                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                    : action.priorityLabel === "SLA Risk"
                      ? "bg-red-50 text-red-700 border border-red-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                {action.priorityLabel}
              </span>
            </div>
            <h2 className="font-semibold text-slate-900 text-base">{action.title}</h2>

            {/* Why this matters (collapsible with transition) */}
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setExpandedWhy(!expandedWhy)}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
              >
                <span
                  className={`inline-block transition-transform duration-200 ${expandedWhy ? "rotate-90" : ""}`}
                >
                  ▶
                </span>
                Why this matters
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ease-in-out ${
                  expandedWhy ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="pt-2 text-sm text-slate-600 pl-5 border-l-2 border-slate-200">
                  {action.why}
                </p>
                {action.potentialLift && (
                  <p className="pt-1.5 pl-5 text-xs text-slate-500 italic">
                    {action.potentialLift}
                  </p>
                )}
              </div>
            </div>

            {/* Draft preview (collapsible) - only for sms/email */}
            {showDraftSection && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setExpandedDraft(!expandedDraft)}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
                >
                  <span
                    className={`inline-block transition-transform duration-200 ${expandedDraft ? "rotate-90" : ""}`}
                  >
                    ▶
                  </span>
                  Draft preview ({action.draftType})
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ease-in-out ${
                    expandedDraft ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="mt-2 pl-5">
                    <textarea
                      value={draftText}
                      onChange={(e) => onDraftChange(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] resize-y transition-shadow"
                      placeholder="Edit your message..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* How AI chose this */}
            <div className="mt-3">
              <button
                type="button"
                onClick={onShowHow}
                className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-1"
              >
                How AI chose this
              </button>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="mt-4 w-full sm:w-auto px-5 py-2.5 bg-[#2F6BFF] text-white rounded-xl text-sm font-medium hover:bg-[#2563eb] focus:ring-2 focus:ring-[#2F6BFF]/30 transition-all duration-200"
            >
              {getCtaLabel(action)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
