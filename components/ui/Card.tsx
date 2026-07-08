import { cn } from "@/lib/utils";

export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "bg-[#F9F9F7] rounded-xl border border-gray-100 hover:border-[#C5A059] hover:shadow-lg transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
