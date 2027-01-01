interface ContactSwipeArrowProps {
  tone?: "lightBg" | "darkBg";
}

function ElongatedArrow() {
  return (
    <svg
      viewBox="0 0 20 14"
      fill="none"
      className="w-5 h-3.5 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M2 7H17.5M12 1.5L17.5 7L12 12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactSwipeArrow({
  tone = "darkBg",
}: ContactSwipeArrowProps) {
  const colorClass =
    tone === "lightBg"
      ? "text-[#C89200] group-hover:text-[#B07E00]"
      : "text-[#EBBC02] group-hover:text-[#FCD34D]";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center w-5 h-3.5 overflow-hidden shrink-0 transition-colors duration-200 ${colorClass}`}
    >
      <span className="inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[120%]">
        <ElongatedArrow />
      </span>
      <span className="absolute inset-0 inline-flex items-center -translate-x-[120%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
        <ElongatedArrow />
      </span>
    </span>
  );
}
