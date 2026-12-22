import { AnimatePresence, motion } from "framer-motion";
import ResponsiveModal from "@/components/my-ui/Sheet"; 
import useCheckout from "@/hooks/useCheckout";
import TicketSelector from "./TicketSelector";
import StripeProvider from "./StripeProvider";
import PaymentForm from "./PaymentForm";
import OrderSummary from "./OrderSummary";
import PaymentStatus from "./PaymentStatus";

export default function TicketCheckout({
  
  open, onOpenChange,
  eventId, title, unitAmount, currency = "inr", ticketsLeft = 10,
  onViewTickets,
}) {
  const maxQuantity = Math.min(10, ticketsLeft);
  const checkout = useCheckout({ eventId, maxQuantity: 5 });
  const { step, session, quantity } = checkout;

  const handleOpenChange = (next) => {
    onOpenChange(next);
    if (!next && step === "done") checkout.reset();
  };

  const heading =
    step === "select" ? "Get tickets" : step === "pay" ? "Payment" : "Order status";

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={handleOpenChange}
      title={heading}
    >
      <div className="max-h-[80dvh] overflow-y-auto bg-[#f0ede6] p-4 text-[#1a1814] sm:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {step === "select" && (
              <TicketSelector
                title={title}
                unitAmount={unitAmount}
                currency={currency}
                maxQuantity={maxQuantity}
                quantity={quantity}
                onQuantityChange={checkout.changeQuantity}
                onContinue={checkout.startPayment}
                loading={checkout.loading}
                error={checkout.error}
              />
            )}

            {step === "pay" && session && (
              <div className="space-y-4">
                <OrderSummary
                  title={title}
                  quantity={quantity}
                  unitAmount={unitAmount}
                  currency={session.currency}
                  total={session.amount}
                />
                <StripeProvider clientSecret={session.clientSecret}>
                  <PaymentForm
                    amount={session.amount}
                    currency={session.currency}
                    orderId={session.paymentIntentId}
                    onComplete={checkout.complete}
                    onBack={checkout.goBack}
                  />
                </StripeProvider>
              </div>
            )}

            {step === "done" && (
              <PaymentStatus
                status={checkout.paymentStatus}
                primaryLabel="View my tickets"
                onPrimary={onViewTickets}
                secondaryLabel="Close"
                onSecondary={() => handleOpenChange(false)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </ResponsiveModal>
  );
}
