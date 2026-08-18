export default function Ticker() {
  const tickerItems = Array(8).fill("SCUDERIA F1 TEAM • 2026 WORLD CHAMPIONSHIP • LIVE TELEMETRY & REPLAY • LIGHTS OUT AND AWAY!");

  return (
    <div className="w-full bg-red-600 text-white py-3 overflow-hidden font-bold text-xs uppercase tracking-widest flex whitespace-nowrap border-y border-red-500/30">
      <div className="animate-marquee flex gap-12 pr-12 min-w-[200%]">
        {tickerItems.map((text, i) => (
          <span key={i} className="tracking-widest flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

