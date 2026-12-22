import { QRCodeSVG } from "qrcode.react";

export default function TicketQR({ bookingId, status, checkedInAt }) {
  const overlay =
    status === "refunded" ? "Refunded" : checkedInAt ? "Used" : null;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5">
        <QRCodeSVG
          value={bookingId}
          size={168}
          level="M"
          className={overlay ? "opacity-20" : ""}
        />
        {overlay && (
          <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold uppercase tracking-widest">
            {overlay}
          </span>
        )}
      </div>
      <p className="font-mono text-xs text-[#1a1814]/60">
        Ref #{bookingId.slice(-8).toUpperCase()}
      </p>
    </div>
  );
}
