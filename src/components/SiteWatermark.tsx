export default function SiteWatermark() {
  return (
    <div className="fixed bottom-3 right-3 z-50 pointer-events-auto">
      <a
        href="https://devzy.site"
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-[#e8edf5] pl-1.5 pr-3 py-1.5 shadow-[0_10px_24px_-14px_rgba(0,80,251,0.45)] hover:shadow-[0_12px_28px_-12px_rgba(0,80,251,0.55)] transition"
        aria-label="Dibuat oleh devzy.site"
      >
        <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0050fb] to-[#3b82f6] text-white flex items-center justify-center text-[10px] font-bold shadow-[0_6px_14px_-6px_rgba(0,80,251,0.8)]">
          D
        </span>
        <span className="text-[11px] text-[#5f6672]">
          website ini dibuat oleh <span className="font-semibold text-[#0050fb] group-hover:underline">devzy.site</span>
        </span>
      </a>
    </div>
  );
}
