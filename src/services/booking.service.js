import ApiService from "./api.service.js";

export default class BookingService extends ApiService {
  getMyBookingsForEvent = async (eventId) => {
    const res = await this.axiosInstance.get(`/bookings/events/${eventId}/my-booking`);
    return res.data;
  };

  getMyBookings = async () => {
    const res = await this.axiosInstance.get(`/bookings/my`);
    return res.data;
  };

  getBookingById = async (bookingId) => {
    const res = await this.axiosInstance.get(`/bookings/${bookingId}`);
    return res.data;
  };

  getEventAttendees = async (eventId) => {
    const res = await this.axiosInstance.get(
      `/bookings/event/${eventId}/attendees`
    );
    return res.data;
  };

  checkInBooking = async (bookingId) => {
    const res = await this.axiosInstance.post(
      `/bookings/${bookingId}/check-in`
    );
    return res.data;
  };
}
