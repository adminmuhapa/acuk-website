export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
  light = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <p className={`eyebrow ${light ? "!bg-white/10 !border-white/15 !text-[#f0d9e1]" : ""}`}>{eyebrow}</p>
      <h2 className={`font-display text-3xl sm:text-4xl md:text-5xl leading-tight mt-3 sm:mt-4 ${light ? "text-white" : "text-[#29272c]"}`}>
        {title}
      </h2>
      {desc && <p className={`mt-4 sm:mt-5 text-sm sm:text-base leading-7 sm:leading-8 ${light ? "text-[#e7dce1]" : "text-[#6a6368]"}`}>{desc}</p>}
    </div>
  );
}

