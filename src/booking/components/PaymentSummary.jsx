import { Receipt } from "lucide-react";
import {formatDate, formatMoney} from "@/utils/formmatters";

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <dt className="text-[#1a1814]/60">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function PaymentSummary({ booking }) {
  const {
    pricePerTicket,
    ticketQTY,
    totalAmount,
    createdAt,
    paymentId: payment,
  } = booking;
  const currency = payment?.currency || "inr";

  return (
    <section className="rounded-3xl bg-[#fbfaf7] p-5 shadow-sm ring-1 ring-black/5">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#1a1814]/60">
        Payment
      </h2>

      <dl className="space-y-2 text-sm">
        <Row
          label="Price per ticket"
          value={formatMoney(pricePerTicket, currency)}
        />
        <Row label="Quantity" value={ticketQTY} />
        <Row label="Booked on" value={formatDate(createdAt)} />
        <div className="flex justify-between border-t border-[#1a1814]/10 pt-3 text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatMoney(totalAmount, currency)}</dd>
        </div>
      </dl>

      {payment?.receiptUrl && (
        <a
          href={payment.receiptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#d95c33] py-3 text-sm font-medium text-white hover:opacity-90"
        >
          <Receipt size={16} /> View receipt
        </a>
      )}
    </section>
  );
}
