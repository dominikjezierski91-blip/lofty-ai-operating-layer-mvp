interface ToastProps {
  message: string;
  role?: "status" | "alert";
}

export default function Toast({ message, role = "status" }: ToastProps) {
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium z-[60]"
      role={role}
    >
      {message}
    </div>
  );
}
