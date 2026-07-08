import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <div className={cn("flex items-center gap-4 mb-4", align === "center" ? "justify-center" : "justify-start")}>
        <div className="h-[1px] w-10 bg-[#C5A059]" />
        <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold">{eyebrow}</span>
        {align === "center" && <div className="h-[1px] w-10 bg-[#C5A059]" />}
      </div>
      <h2
        className={cn(
          "text-4xl md:text-5xl font-serif font-bold mb-4",
          dark ? "text-white" : "text-gray-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("max-w-2xl", align === "center" && "mx-auto", dark ? "text-gray-400" : "text-gray-600")}>
          {description}
        </p>
      )}
    </div>
  );
}
