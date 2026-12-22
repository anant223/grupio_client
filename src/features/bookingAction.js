import { createAsyncThunk } from "@reduxjs/toolkit";
import BookingService from "@/services/booking.service";

const bookingService = new BookingService();

const getError = (error, fallback) =>
  error.response?.data?.error || error.message || fallback;

// all my tickets
const myBookings = createAsyncThunk(
  "booking/myBookings",
  async (_, { rejectWithValue }) => {
    try {
      const res = await bookingService.getMyBookings();
      return res.data;
    } catch (error) {
      return rejectWithValue(getError(error, "Failed to fetch bookings"));
    }
  }
);

// my tickets for one event (array)
const myBookingDetail = createAsyncThunk(
  "booking/myBookingDetail",
  async (eventId, { rejectWithValue }) => {
    try {
      const res = await bookingService.getMyBookingsForEvent(eventId);
      return res.data;
    } catch (error) {
      return rejectWithValue(getError(error, "Failed to fetch booking detail"));
    }
  }
);

// single ticket by bookingId
const bookingById = createAsyncThunk(
  "booking/bookingById",
  async (bookingId, { rejectWithValue }) => {
    try {
      const res = await bookingService.getBookingById(bookingId);
      return res.data;
    } catch (error) {
      return rejectWithValue(getError(error, "Failed to fetch ticket"));
    }
  }
);

// organizer: attendee list
const eventAttendees = createAsyncThunk(
  "booking/eventAttendees",
  async (eventId, { rejectWithValue }) => {
    try {
      const res = await bookingService.getEventAttendees(eventId);
      return res.data;
    } catch (error) {
      return rejectWithValue(getError(error, "Failed to fetch attendees"));
    }
  }
);

// organizer: scan QR
const checkIn = createAsyncThunk(
  "booking/checkIn",
  async (bookingId, { rejectWithValue }) => {
    try {
      const res = await bookingService.checkInBooking(bookingId);
      return res.data;
    } catch (error) {
      return rejectWithValue(getError(error, "Check-in failed"));
    }
  }
);

export { myBookings, myBookingDetail, bookingById, eventAttendees, checkIn };
