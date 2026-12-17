import Image from "next/image";

export default function DevzyWatermark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="text-inherit">website ini dibuat oleh</span>
      <a
        href="https://devzy.site"
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-1.5 font-medium text-[#0050fb] hover:underline"
        aria-label="Buka devzy.site"
      >
        <span className="w-5 h-5 rounded-full overflow-hidden inline-flex items-center justify-center bg-[#0050fb] shadow-[0_4px_10px_-4px_rgba(0,80,251,0.8)] shrink-0">
          <Image src="/devzy-logo.png" alt="Devzy" width={20} height={20} className="w-5 h-5 object-cover" />
        </span>
        <span>devzy.site</span>
      </a>
    </span>
  );
}
