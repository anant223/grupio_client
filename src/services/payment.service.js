import ApiService from "./api.service";

export default class PaymentService extends ApiService {
  createPaymentIntent = async (eventId, quantity) => {
    const res = await this.axiosInstance.post(
      `/payments/events/${eventId}/intent`,
      { ticketQuantity: quantity }
    );
    return res.data.data;
  };
  createStripeAccount = async () => {
    const res = await this.axiosInstance.post(`/stripe/onboard`);
    return res.data;
  };
  userAccountStatus = async () => {
    const res = await this.axiosInstance.post(`/stripe/status`);
    return res.data;
  }
}
