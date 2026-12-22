import { useCallback, useState } from "react";
import PaymentService from "@/services/payment.service";

const paymentService = new PaymentService();

export default function useCheckout({ eventId, maxQuantity = 1 }) {
  const [step, setStep] = useState("select");
  const [quantity, setQuantity] = useState(1);
  const [session, setSession] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const changeQuantity = useCallback(
    (q) => setQuantity(Math.min(Math.max(1, q), maxQuantity)),
    [maxQuantity]
  );

  const startPayment = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
          console.log("hello")

      const data = await paymentService.createPaymentIntent(eventId, {
        quantity,
      });
      console.log("data", data);
      setSession(data);
      setStep("pay");
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Couldn't start payment"
      );
    } finally {
      setLoading(false);
    }
  }, [eventId, quantity]);

  const goBack = useCallback(() => {
    setSession(null);
    setStep("select");
  }, []);

  const complete = useCallback((status) => {
    setPaymentStatus(status);
    setStep("done");
  }, []);

  const reset = useCallback(() => {
    setStep("select");
    setQuantity(1);
    setSession(null);
    setPaymentStatus(null);
    setError(null);
  }, []);

  return {
    step,
    quantity,
    session,
    paymentStatus,
    loading,
    error,
    provider: "stripe",
    setProvider: () => {},
    changeQuantity,
    startPayment,
    goBack,
    complete,
    reset,
  };
}
