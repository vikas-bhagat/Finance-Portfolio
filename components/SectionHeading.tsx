import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <div className={cn("eyebrow", align === "center" && "justify-center")}>
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
