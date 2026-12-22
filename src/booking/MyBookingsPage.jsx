import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useBooking from "@/hooks/useBooking";
import BookingListItem from "./components/BookingListItem";
import BookingEmpty from "./components/BookingEmpty.jsx";
import BookingError from "./components/BookingError.jsx";

const TABS = ["upcoming", "past"];

export default function MyBookingsPage() {
  const navigate = useNavigate();
  const { myBookings, loading, error, fetchMyBookings } = useBooking();
  const [tab, setTab] = useState("upcoming");

  useEffect(() => {
    fetchMyBookings();
  }, [fetchMyBookings]);

  const { upcoming, past } = useMemo(() => {
    const now = Date.now();
    const isUpcoming = (b) => {
      const end = b.eventId?.endDateTime || b.eventId?.startDateTime;
      return end && new Date(end).getTime() >= now;
    };
    console.log(myBookings);
    return {
      upcoming: myBookings?.filter(isUpcoming),
      past: myBookings.filter((b) => !isUpcoming(b)),
    };
  }, [myBookings]);

  const list = tab === "upcoming" ? upcoming : past;

  return (
    <div className="min-h-dvh bg-[#f0ede6] px-4 py-6 text-[#1a1814]">
      <div className="mx-auto w-full max-w-2xl space-y-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="rounded-full p-2 hover:bg-black/5"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-serif text-2xl">My Bookings</h1>
        </div>

        <div className="flex gap-1 rounded-full bg-black/5 p-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 rounded-full py-2 text-sm font-medium capitalize transition ${
                tab === t ? "bg-white shadow-sm" : "text-[#1a1814]/60"
              }`}
            >
              {t} ({t === "upcoming" ? upcoming.length : past.length})
            </button>
          ))}
        </div>

        {loading && !myBookings.length && (
          <div className="animate-pulse space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-black/10" />
            ))}
          </div>
        )}

        {!loading && error && (
          <BookingError message={error} onRetry={fetchMyBookings} />
        )}

        {!loading && !error && list.length === 0 && (
          <BookingEmpty
            message={
              tab === "upcoming"
                ? "No upcoming bookings yet."
                : "No past bookings."
            }
            onExplore={() => navigate("/main/all-events")}
          />
        )}

        {!error && list.length > 0 && (
          <ul className="space-y-3">
            {list.map((b) => (
              <BookingListItem
                key={b._id}
                booking={b}
                onClick={() => navigate(`/main/tickets/${b.bookingId}`)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
