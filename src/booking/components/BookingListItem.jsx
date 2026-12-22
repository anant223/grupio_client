import { Calendar, ChevronRight, MapPin } from "lucide-react";
import BookingStatusBadge from "./BookingStatusBadge.jsx";
import { formatDate, formatTime } from "@/utils/formmatters.js";

export default function BookingListItem({ booking, onClick }) {
  const { eventId: event, ticketQTY, status, checkedInAt } = booking;
  const venue = event?.location?.address || event?.location?.formattedAddress;

  return (
    <li>
      <button
        onClick={onClick}
        className="flex w-full items-center gap-4 rounded-2xl bg-[#fbfaf7] p-3 text-left shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
      >
        <img
          src={event?.image}
          alt=""
          className="h-20 w-20 shrink-0 rounded-xl bg-black/10 object-cover"
        />

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="truncate font-medium">
              {event?.title || "Event unavailable"}
            </h2>
            <BookingStatusBadge status={status} checkedInAt={checkedInAt} />
          </div>

          {event?.startDateTime && (
            <p className="flex items-center gap-1.5 text-xs text-[#1a1814]/65">
              <Calendar size={13} className="shrink-0" />
              {formatDate(event.startDateTime)} ·{" "}
              {formatTime(event.startDateTime)}
            </p>
          )}
          <p className="flex items-center gap-1.5 truncate text-xs text-[#1a1814]/65">
            <MapPin size={13} className="shrink-0" />
            <span className="truncate">{venue || "Online event"}</span>
          </p>
          <p className="text-xs text-[#1a1814]/50">
            {ticketQTY} {ticketQTY > 1 ? "tickets" : "ticket"}
          </p>
        </div>

        <ChevronRight size={16} className="shrink-0 text-[#1a1814]/30" />
      </button>
    </li>
  );
}
