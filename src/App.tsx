import { useState, useEffect, useCallback } from "react";
import LoftyDashboardMock from "./components/LoftyDashboardMock";
import AIBriefingOverlay from "./components/AIBriefingOverlay";

const AI_BRIEFING_AUTO_OPENED_KEY = "aiBriefingAutoOpened";
const AUTO_OPEN_DELAY_MS = 2500;

function App() {
  const [isBriefingOpen, setIsBriefingOpen] = useState(false);

  const toggleBriefing = useCallback(
    () => setIsBriefingOpen((prev) => !prev),
    []
  );

  // Auto-open AI Briefing once per session after 2.5 seconds
  useEffect(() => {
    if (typeof sessionStorage === "undefined") return;
    if (sessionStorage.getItem(AI_BRIEFING_AUTO_OPENED_KEY) === "1") return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(AI_BRIEFING_AUTO_OPENED_KEY, "1");
      setIsBriefingOpen(true);
    }, AUTO_OPEN_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <LoftyDashboardMock onOpenBriefing={toggleBriefing} />

      {/* AI Briefing toggle button - always visible, opens/closes overlay */}
      <button
        type="button"
        onClick={toggleBriefing}
        className={`fixed top-4 right-20 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md ${
          isBriefingOpen
            ? "bg-slate-700 text-white hover:bg-slate-800"
            : "bg-[#2F6BFF] text-white hover:opacity-90"
        }`}
        aria-expanded={isBriefingOpen}
        aria-label={isBriefingOpen ? "Close AI Briefing" : "Open AI Briefing"}
      >
        {isBriefingOpen ? (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Close
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            AI Briefing
          </>
        )}
      </button>

      {isBriefingOpen && <AIBriefingOverlay onClose={toggleBriefing} />}
    </div>
  );
}

export default App;
