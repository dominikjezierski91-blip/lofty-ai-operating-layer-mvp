interface CallModalProps {
  contactName: string;
  phoneNumber: string;
  onStartCall: () => void;
  onCancel: () => void;
}

export default function CallModal({
  contactName,
  phoneNumber,
  onStartCall,
  onCancel,
}: CallModalProps) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-5 border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="call-modal-title" className="font-semibold text-slate-900 mb-1">
          Call lead
        </h2>
        <p className="text-slate-600 text-sm">{contactName}</p>
        <p className="text-slate-500 text-sm font-mono mt-0.5">{phoneNumber}</p>
        <div className="flex gap-3 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onStartCall}
            className="flex-1 py-2.5 bg-[#2F6BFF] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Start Call
          </button>
        </div>
      </div>
    </div>
  );
}
