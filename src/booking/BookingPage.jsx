import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import TicketCard from "./components/TicketCard.jsx";
import PaymentSummary from "./components/PaymentSummary.jsx";
import BookingSkeleton from "./components/BookingSkeleton.jsx";
import BookingError from "./components/BookingError.jsx";
import useBooking from "@/hooks/useBooking.js";
import { useEffect } from "react";

export default function BookingDetailPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
    const {
      current: booking,
      loading,
      error,
      fetchBookingById,
      resetCurrent,
    } = useBooking();

  useEffect(() => {
    fetchBookingById(bookingId);
    return () => resetCurrent();
  }, [bookingId, fetchBookingById, resetCurrent]);

  const isReady = booking?.bookingId === bookingId;

  return (
    <div className="min-h-dvh bg-[#f0ede6] px-4 py-6 text-[#1a1814]">
      <div className="mx-auto w-full max-w-md space-y-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm text-[#1a1814]/70 hover:text-[#1a1814]"
        >
          <ArrowLeft size={16} /> Back
        </button>

        {loading && <BookingSkeleton />}
        {!loading && error && (
          <BookingError
            message={error}
            onRetry={() => fetchBookingById(bookingId)}
          />
        )}
        {!loading && !error && isReady && (
          <>
            <TicketCard booking={booking} />
            <PaymentSummary booking={booking} />
          </>
        )}
      </div>
    </div>
  );
}
