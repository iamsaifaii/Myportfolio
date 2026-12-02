"use client";

interface ChipGroupProps {
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
  ariaLabel: string;
}

/**
 * Reusable Tally-style selectable pill chip stack supporting both
 * single-select and multi-select fields with high-contrast mobile tap targets.
 */
export function ChipGroup({ options, selected, onToggle, ariaLabel }: ChipGroupProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-col items-start gap-2.5"
    >
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onToggle(option)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-[0.84rem] font-medium border transition-all duration-150 text-left cursor-pointer ${
              isSelected
                ? "bg-[#fff4f0] border-[#ff5722] text-[#c23b10] shadow-[0_1px_4px_rgba(255,87,34,0.16)]"
                : "bg-white border-gray-200/90 text-[#27272a] hover:border-gray-300 hover:bg-gray-50/70"
            }`}
            style={{ fontFamily: "var(--font-body)" }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
