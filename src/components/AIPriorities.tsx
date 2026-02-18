import { useState, useCallback } from "react";
import type { PriorityAction } from "../types";

const MOCK_PRIORITIES: Omit<PriorityAction, "rank">[] = [
  {
    id: "1",
    title: "Respond to high-intent Zillow lead",
    category: "Lead",
    priorityLabel: "High",
    confidence: 0.92,
    why: "Lead intent score: 92%. Responding within 5 min increases conversion by 40%.",
    signals: ["Intent 92", "Last touched 2h ago", "Hot lead alert"],
    draftType: "SMS",
    draftText: "Hi! Thanks for your interest. I'd love to schedule a quick call to discuss your home search. When works for you this week?",
    cta: "Approve & Send",
    status: "pending",
  },
  {
    id: "2",
    title: "Follow up with seller (4 days no contact)",
    category: "Seller",
    priorityLabel: "SLA Risk",
    confidence: 0.81,
    why: "Seller follow-up overdue. Risk of losing listing opportunity if not contacted within 24h.",
    signals: ["Last touched 4d", "SLA breach risk", "Listing prep pending"],
    draftType: "Email",
    draftText: "Hi — checking in. Wanted to see how the staging prep is going. Let me know if you need anything before we list next week.",
    cta: "Approve & Send",
    status: "pending",
  },
  {
    id: "3",
    title: "Confirm tomorrow's showing",
    category: "Showing",
    priorityLabel: "Medium",
    confidence: 0.74,
    why: "Calendar event detected. Confirmation increases attendance rate by 25%.",
    signals: ["Appt tomorrow", "No confirmation yet", "Property viewed 3x"],
    draftType: "SMS",
    draftText: "Reminder: Your showing at 142 Oak St is tomorrow at 2pm. Reply YES to confirm or let me know if you need to reschedule.",
    cta: "Approve & Send",
    status: "pending",
  },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getPriorityBadgeStyles(label: string): string {
  switch (label) {
    case "High":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "SLA Risk":
      return "bg-red-100 text-red-800 border-red-200";
    case "Medium":
      return "bg-slate-100 text-slate-700 border-slate-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

export default function AIPriorities() {
  const [priorities] = useState<PriorityAction[]>(() =>
    MOCK_PRIORITIES.map((p, i) => ({ ...p, rank: i + 1 }))
  );
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [completed, setCompleted] = useState<PriorityAction[]>([]);
  const [expandedWhy, setExpandedWhy] = useState<Set<string>>(new Set());
  const [expandedDraft, setExpandedDraft] = useState<Set<string>>(new Set());
  const [editedDrafts, setEditedDrafts] = useState<Record<string, string>>({});
  const [showHowModal, setShowHowModal] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const pendingPriorities = priorities
    .filter((p) => !completedIds.has(p.id))
    .map((p, i) => ({ ...p, rank: i + 1 }));

  const toggleWhy = useCallback((id: string) => {
    setExpandedWhy((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleDraft = useCallback((id: string) => {
    setExpandedDraft((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const getDraftText = useCallback(
    (action: PriorityAction) =>
      editedDrafts[action.id] ?? action.draftText,
    [editedDrafts]
  );

  const setDraftText = useCallback((id: string, text: string) => {
    setEditedDrafts((prev) => ({ ...prev, [id]: text }));
  }, []);

  const approveAction = useCallback(
    (id: string) => {
      const action = priorities.find((p) => p.id === id);
      if (!action) return;

      setCompletedIds((prev) => new Set(prev).add(id));
      setCompleted((prev) => [...prev, { ...action, status: "completed" as const }]);
      setToast("Logged to CRM ✓");

      const timer = setTimeout(() => setToast(null), 2500);
      return () => clearTimeout(timer);
    },
    [priorities]
  );

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <h1 className="text-2xl font-semibold text-slate-900">
        {getGreeting()}, Alex.
      </h1>
      <p className="text-slate-600 mt-1 mb-6">
        {pendingPriorities.length > 0
          ? `${pendingPriorities.length} actions today will likely generate the most revenue.`
          : "All high-priority actions completed for today."}
      </p>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium z-50"
          role="status"
        >
          {toast}
        </div>
      )}

      {/* Pending cards */}
      <div className="space-y-4">
        {pendingPriorities.map((action) => (
          <ActionCard
            key={action.id}
            action={action}
            isCompleted={false}
            expandedWhy={expandedWhy.has(action.id)}
            expandedDraft={expandedDraft.has(action.id)}
            draftText={getDraftText(action)}
            onToggleWhy={() => toggleWhy(action.id)}
            onToggleDraft={() => toggleDraft(action.id)}
            onDraftChange={(text) => setDraftText(action.id, text)}
            onApprove={() => approveAction(action.id)}
            onShowHow={() => setShowHowModal(action.id)}
            getPriorityBadgeStyles={getPriorityBadgeStyles}
          />
        ))}
      </div>

      {/* Completed today section */}
      {completed.length > 0 && (
        <section className="mt-8 pt-6 border-t border-slate-200">
          <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">
            Completed today
          </h2>
          <div className="space-y-2">
            {completed.map((action) => (
              <div
                key={action.id}
                className="flex items-center gap-3 py-2 px-3 bg-slate-50 rounded-lg text-slate-600"
              >
                <span className="text-emerald-600">✓</span>
                <span className="line-through text-sm">{action.title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* "How AI chose this" modal */}
      {showHowModal && (
        <HowModal
          action={priorities.find((p) => p.id === showHowModal) ?? completed.find((c) => c.id === showHowModal)}
          onClose={() => setShowHowModal(null)}
        />
      )}
    </div>
  );
}

interface ActionCardProps {
  action: PriorityAction;
  isCompleted: boolean;
  expandedWhy: boolean;
  expandedDraft: boolean;
  draftText: string;
  onToggleWhy: () => void;
  onToggleDraft: () => void;
  onDraftChange: (text: string) => void;
  onApprove: () => void;
  onShowHow: () => void;
  getPriorityBadgeStyles: (label: string) => string;
}

function ActionCard({
  action,
  expandedWhy,
  expandedDraft,
  draftText,
  onToggleWhy,
  onToggleDraft,
  onDraftChange,
  onApprove,
  onShowHow,
  getPriorityBadgeStyles,
}: ActionCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 p-5 transition-all">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold">
          {action.rank}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getPriorityBadgeStyles(action.priorityLabel)}`}
            >
              {action.priorityLabel}
            </span>
            <span className="text-xs text-slate-500">{action.category}</span>
          </div>
          <h2 className="font-semibold text-slate-900">{action.title}</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Confidence {(action.confidence * 100).toFixed(0)}%
          </p>

          {/* Why this matters (expandable) */}
          <div className="mt-3">
            <button
              type="button"
              onClick={onToggleWhy}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              {expandedWhy ? "▼" : "▶"} Why this matters
            </button>
            {expandedWhy && (
              <p className="mt-1.5 text-sm text-slate-600 pl-4 border-l-2 border-slate-200">
                {action.why}
              </p>
            )}
          </div>

          {/* Draft preview (expandable) */}
          <div className="mt-3">
            <button
              type="button"
              onClick={onToggleDraft}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              {expandedDraft ? "▼" : "▶"} Draft preview ({action.draftType})
            </button>
            {expandedDraft && (
              <div className="mt-2 pl-4">
                <label className="text-xs text-slate-500 block mb-1">
                  Editable draft
                </label>
                <textarea
                  value={draftText}
                  onChange={(e) => onDraftChange(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400 resize-y"
                  placeholder="Edit your message..."
                />
              </div>
            )}
          </div>

          {/* Trust link */}
          <div className="mt-3">
            <button
              type="button"
              onClick={onShowHow}
              className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-1"
            >
              How AI chose this
            </button>
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={onApprove}
            className="mt-4 w-full sm:w-auto px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            {action.cta}
          </button>
        </div>
      </div>
    </div>
  );
}

function HowModal({
  action,
  onClose,
}: {
  action: PriorityAction | undefined;
  onClose: () => void;
}) {
  if (!action) return null;

  const topSignals = action.signals.slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-modal-title"
    >
      <div
        className="bg-white rounded-xl shadow-xl max-w-md w-full p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="how-modal-title" className="font-semibold text-slate-900 mb-3">
          How AI chose this
        </h2>
        <p className="text-sm text-slate-600 mb-4">{action.title}</p>
        <ul className="space-y-2 mb-4">
          {topSignals.map((s, i) => (
            <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              {s}
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 italic">
          Review before send is on
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Close
        </button>
      </div>
    </div>
  );
}
