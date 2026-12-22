import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  myBookings,
  myBookingDetail,
  bookingById,
  eventAttendees,
  checkIn,
} from "@/features/bookingAction.js";
import { clearCurrent } from "@/app/slices/bookingSlice";

export default function useBooking() {
  console.log("hell")
  const dispatch = useDispatch();
  const state = useSelector((s) => s.booking);
  console.log(state.myBookings);

  const fetchMyBookings = useCallback(() => dispatch(myBookings()), [dispatch]);
  const fetchEventBookings = useCallback(
    (eventId) => dispatch(myBookingDetail(eventId)),
    [dispatch]
  );
  const fetchBookingById = useCallback(
    (id) => dispatch(bookingById(id)),
    [dispatch]
  );
  const fetchAttendees = useCallback(
    (eventId) => dispatch(eventAttendees(eventId)),
    [dispatch]
  );
  const checkInTicket = useCallback((id) => dispatch(checkIn(id)), [dispatch]);
  const resetCurrent = useCallback(() => dispatch(clearCurrent()), [dispatch]);

  return {
    ...state,
    fetchMyBookings,
    fetchEventBookings,
    fetchBookingById,
    fetchAttendees,
    checkInTicket,
    resetCurrent,
  };
}
