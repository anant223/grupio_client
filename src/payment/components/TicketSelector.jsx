import QuantityStepper from "./QuantityStepper";
import OrderSummary from "./OrderSummary";
import CheckoutButton from "./CheckoutButton";
import { formatPrice } from "@/lib/formatPrice";

export default function TicketSelector({
  title, unitAmount, currency, maxQuantity,
  quantity, onQuantityChange, onContinue, loading, error,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4">
        <div className="min-w-0">
          <p className="font-medium">General admission</p>
          <p className="text-sm text-[#1a1814]/60">{formatPrice(unitAmount, currency)} each</p>
        </div>
        <QuantityStepper value={quantity} max={maxQuantity} onChange={onQuantityChange} />
      </div>

      <OrderSummary title={title} quantity={quantity} unitAmount={unitAmount} currency={currency} />

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <CheckoutButton onClick={onContinue} loading={loading}>
        Continue to payment
      </CheckoutButton>
    </div>
  );
}
