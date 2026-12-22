import { formatMoney } from "@/utils/formmatters";

export default function OrderSummary({ title, quantity, unitAmount, currency, total }) {
  const finalTotal = total ?? unitAmount * quantity;

  return (
    <div className="rounded-2xl bg-white p-4">
      <p className="truncate text-sm text-[#1a1814]/60">{title}</p>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt>
            {quantity} × ticket{quantity > 1 ? "s" : ""}
          </dt>
          <dd className="tabular-nums">{formatMoney(unitAmount * quantity, currency)}</dd>
        </div>
        <div className="flex justify-between border-t border-[#1a1814]/10 pt-2 text-base font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatMoney(finalTotal, currency)}</dd>
        </div>
      </dl>
    </div>
  );
}
