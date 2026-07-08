import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 bg-[#0B132B]">
      <span className="text-[#C5A059] text-sm uppercase tracking-[3px] font-semibold mb-4">Page Not Found</span>
      <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6">404</h1>
      <p className="text-gray-400 max-w-md mb-10">
        The page you're looking for doesn't exist, or may have moved. Let's get you back to a room with a view.
      </p>
      <Button href="/">Back to Home</Button>
    </section>
  );
}
