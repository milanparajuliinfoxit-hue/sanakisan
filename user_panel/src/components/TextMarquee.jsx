
export default function TextMarquee({ text, speed = 28 }) {
  return (
    <div className="overflow-hidden border-y border-green-800 bg-green-900 py-4">
      <div
        className="flex w-max gap-10 whitespace-nowrap animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {[1, 2].map((item) => (
          <div key={item} className="flex items-center gap-10">
            <span className="text-sm font-semibold tracking-wide text-emerald-50 sm:text-base">
              {text}
            </span>

            <span className="text-amber-400">✦</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </div>
  );
}

