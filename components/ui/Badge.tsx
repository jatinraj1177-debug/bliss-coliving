import { cn } from "@/lib/utils";

export default function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "bg-[#C5A059] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-3 rounded",
        className
      )}
    >
      {children}
    </span>
  );
}
