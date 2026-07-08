export default function Loader() {
  return (
    <div className="fixed inset-0 z-[200] bg-[#0B132B] flex flex-col items-center justify-center gap-6">
      <div className="font-serif text-3xl text-white tracking-widest">
        BLISS <span className="text-[#C5A059]">COLIVING</span>
      </div>
      <div className="w-40 h-[2px] bg-gray-700 overflow-hidden rounded-full">
        <div className="h-full w-1/3 bg-[#C5A059] animate-[loaderSlide_1.1s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
