import { AlertCircle } from "lucide-react";

export default function BookingError({ message, onRetry }) {
  return (
    <div className="space-y-3 rounded-3xl bg-[#fbfaf7] p-6 text-center shadow-sm ring-1 ring-black/5">
      <AlertCircle className="mx-auto text-red-600" />
      <p className="text-sm">{message}</p>
      <button
        onClick={onRetry}
        className="rounded-xl bg-[#1a1814] px-4 py-2 text-sm text-white hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
