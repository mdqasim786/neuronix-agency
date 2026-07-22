interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  return (
    <div className={`text-center max-w-3xl mx-auto mb-14 ${className}`}>
      {label && (
        <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
          {label}
        </span>
      )}
      <h2
        className={`font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4 ${titleClassName}`}
      >
        {title}
      </h2>
      {description && (
        <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
