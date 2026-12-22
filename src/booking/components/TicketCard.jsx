import { Calendar, MapPin, Users } from "lucide-react";
import TicketQR from "./TicketQR.jsx";
import BookingStatusBadge from "./BookingStatusBadge.jsx";
import { formatDate, formatTime } from "@/utils/formmatters";

export default function TicketCard({ booking }) {
  const { eventId: event, bookingId, ticketQTY, status, checkedInAt } = booking;
  const venue = event?.location?.address || event?.location?.formattedAddress;

  return (
    <article className="overflow-hidden rounded-3xl bg-[#fbfaf7] shadow-md ring-1 ring-black/5">
      <div className="relative h-40 sm:h-48">
        <img
          src={event?.image}
          alt={event?.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute right-3 top-3">
          <BookingStatusBadge status={status} checkedInAt={checkedInAt} />
        </div>
      </div>

      <div className="space-y-4 p-5">
        <h1 className="font-serif text-2xl leading-tight">{event?.title}</h1>
        <ul className="space-y-2 text-sm text-[#1a1814]/75">
          <li className="flex items-center gap-2">
            <Calendar size={16} className="shrink-0" />
            {formatDate(event?.startDateTime)} ·{" "}
            {formatTime(event?.startDateTime)}
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0" />
            {venue || "Online event"}
          </li>
          <li className="flex items-center gap-2">
            <Users size={16} className="shrink-0" />
            {ticketQTY} {ticketQTY > 1 ? "tickets" : "ticket"}
          </li>
        </ul>
      </div>

      {/* perforated divider */}
      <div className="relative">
        <div className="border-t-2 border-dashed border-[#1a1814]/15" />
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#f0ede6]" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#f0ede6]" />
      </div>

      <div className="p-5">
        <TicketQR
          bookingId={bookingId}
          status={status}
          checkedInAt={checkedInAt}
        />
      </div>
    </article>
  );
}
