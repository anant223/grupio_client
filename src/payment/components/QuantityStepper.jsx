import { Minus, Plus } from "lucide-react";

const btn =
  "grid size-11 place-items-center rounded-full transition-colors hover:bg-[#1a1814]/5 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-[#D85A30]";

export default function QuantityStepper({ value, min = 1, max = 10, onChange }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#1a1814]/15 bg-white">
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Remove one ticket"
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span aria-live="polite" className="w-8 text-center text-base font-medium tabular-nums">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Add one ticket"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
