import { Ticket } from "lucide-react";

export default function BookingEmpty({ message, onExplore }) {
  return (
    <div className="space-y-3 rounded-3xl bg-[#fbfaf7] p-8 text-center shadow-sm ring-1 ring-black/5">
      <Ticket className="mx-auto text-[#1a1814]/40" />
      <p className="text-sm text-[#1a1814]/70">{message}</p>
      <button
        onClick={onExplore}
        className="rounded-xl bg-[#d95c33] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        Explore events
      </button>
    </div>
  );
}
