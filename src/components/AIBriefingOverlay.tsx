import { useState, useCallback, useEffect, useRef } from "react";
import type { PriorityAction } from "../types";
import { MOCK_PRIORITIES } from "../data/mockPriorities";
import ActionCard from "./ActionCard";
import Toast from "./Toast";
import CallModal from "./CallModal";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

interface AIBriefingOverlayProps {
  onClose: () => void;
}

export default function AIBriefingOverlay({ onClose }: AIBriefingOverlayProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [priorities, setPriorities] = useState<PriorityAction[]>(() =>
    MOCK_PRIORITIES.map((p, i) => ({ ...p, rank: i + 1 }))
  );
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());
  const [editedDrafts, setEditedDrafts] = useState<Record<string, string>>({});
  const [showHowModal, setShowHowModal] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [callAction, setCallAction] = useState<PriorityAction | null>(null);

  const pendingCount = priorities.filter((p) => !removingIds.has(p.id)).length;
  const allCompleted = priorities.length === 0;

  const getDraftText = useCallback(
    (action: PriorityAction) => editedDrafts[action.id] ?? action.draftText,
    [editedDrafts]
  );

  const setDraftText = useCallback((id: string, text: string) => {
    setEditedDrafts((prev) => ({ ...prev, [id]: text }));
  }, []);

  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (callAction) setCallAction(null);
        else if (showHowModal) setShowHowModal(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose, callAction, showHowModal]);

  const approveAction = useCallback((id: string, toastMsg = "Draft queued") => {
    setToast(toastMsg);
    setRemovingIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setPriorities((prev) => prev.filter((p) => p.id !== id));
      setRemovingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 300);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const handleCallAction = useCallback((action: PriorityAction) => {
    setCallAction(action);
  }, []);

  const handleStartCall = useCallback(() => {
    if (!callAction) return;
    setCallAction(null);
    approveAction(callAction.id, "Calling…");
  }, [callAction, approveAction]);

  return (
    <>
      {/* Backdrop - click to close */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Modal container - centered, max-width 720px, Lofty styling */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 pt-12 pb-12 pointer-events-none focus:outline-none"
        role="dialog"
        aria-modal="true"
        aria-label="AI Daily Briefing"
      >
        <div
          className="w-full max-w-[720px] bg-[#F5F7FA] rounded-2xl shadow-xl border border-slate-200/80 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header - white card surface */}
          <header className="flex items-start justify-between p-6 pb-4 border-b border-slate-200/60 bg-white rounded-t-2xl">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
                {getGreeting()}, Dominik.
              </h1>
              <p className="text-slate-500 mt-1">
                {allCompleted
                  ? "You're clear for today. Dashboard is up to date."
                  : `${pendingCount} actions today will likely generate the most revenue.`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -m-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Close briefing"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </header>

          {/* Main content */}
          <main className="p-6 overflow-auto max-h-[calc(100vh-12rem)] rounded-b-2xl">
            {allCompleted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold text-slate-900">
                  You&apos;re clear for today
                </h2>
                <p className="text-slate-500 mt-2 max-w-sm">
                  Dashboard is up to date.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {priorities.map((action, i) => (
                  <ActionCard
                    key={action.id}
                    action={{ ...action, rank: i + 1 }}
                    isRemoving={removingIds.has(action.id)}
                    draftText={getDraftText(action)}
                    onDraftChange={(text) => setDraftText(action.id, text)}
                    onApprove={() => approveAction(action.id)}
                    onShowHow={() => setShowHowModal(action.id)}
                    onCall={handleCallAction}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} />}

      {/* Call modal */}
      {callAction?.contact && (
        <CallModal
          contactName={callAction.contact.name}
          phoneNumber={callAction.contact.phone}
          onStartCall={handleStartCall}
          onCancel={() => setCallAction(null)}
        />
      )}

      {/* How AI chose this modal */}
      {showHowModal && (
        <HowModal
          action={
            priorities.find((p) => p.id === showHowModal) ??
            MOCK_PRIORITIES.find((p) => p.id === showHowModal)
          }
          onClose={() => setShowHowModal(null)}
        />
      )}
    </>
  );
}

function HowModal({
  action,
  onClose,
}: {
  action: (typeof MOCK_PRIORITIES)[number] | undefined;
  onClose: () => void;
}) {
  if (!action) return null;

  const topSignals = action.signals.slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-xl max-w-md w-full p-5 border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="how-modal-title" className="font-semibold text-slate-900 mb-3">
          How AI chose this
        </h2>
        <p className="text-sm text-slate-600 mb-4">{action.title}</p>
        <ul className="space-y-2 mb-4">
          {topSignals.map((s, i) => (
            <li
              key={i}
              className="text-sm text-slate-700 flex items-center gap-2"
            >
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
          className="mt-4 w-full py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
