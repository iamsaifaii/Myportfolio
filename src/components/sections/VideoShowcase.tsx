"use client";

export default function VideoShowcase() {
  return (
    <div className="w-full relative rounded-none border-y border-gray-200/90 shadow-sm bg-black overflow-hidden">
      <video
        src="/videos/showreel.mp4"
        poster="/images/hero-showcase.jpg"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto max-h-[85vh] object-cover object-center block"
      />
    </div>
  );
}
