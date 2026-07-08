import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "dark";
  className?: string;
  target?: string;
};

export default function Button({ href, children, variant = "solid", className, target }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-8 py-4 rounded font-medium transition-colors duration-300 text-sm tracking-wide";

  const variants: Record<string, string> = {
    solid: "bg-[#C5A059] text-white hover:bg-white hover:text-gray-900 border border-[#C5A059]",
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-gray-900",
    dark: "bg-gray-900 text-white hover:bg-[#C5A059] border border-gray-900 hover:border-[#C5A059]",
  };

  return (
    <Link href={href} target={target} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
