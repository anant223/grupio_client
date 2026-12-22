import { createSlice } from "@reduxjs/toolkit";
import {
  myBookings,
  myBookingDetail,
  bookingById,
  eventAttendees,
  checkIn,
} from "@/features/bookingAction";

const initialState = {
  myBookings: [],
  eventBookings: [],
  current: null,
  attendees: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    clearCurrent: (state) => {
      state.current = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(myBookings.fulfilled, (state, { payload }) => {
        console.log("state.myBookings", state.myBookings);
        state.myBookings = payload;
      })
      .addCase(myBookingDetail.fulfilled, (state, { payload }) => {
        state.eventBookings = payload;
      })
      .addCase(bookingById.fulfilled, (state, { payload }) => {
        state.current = payload;
      })
      .addCase(eventAttendees.fulfilled, (state, { payload }) => {
        state.attendees = payload;
      })
      .addCase(checkIn.fulfilled, (state, { payload }) => {
        const a = state.attendees.find(
          (x) => x.bookingId === payload.bookingId
        );
        if (a) a.checkedInAt = payload.checkedInAt;
      })
      .addMatcher(
        (action) =>
          action.type.startsWith("booking/") &&
          action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) =>
          action.type.startsWith("booking/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )
      .addMatcher(
        (action) =>
          action.type.startsWith("booking/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error =
            action.payload || action.error?.message || "Something went wrong";
        }
      );
  },
});

export const { clearCurrent } = bookingSlice.actions;
export default bookingSlice.reducer;
