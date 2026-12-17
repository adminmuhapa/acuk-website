import { getSiteContent } from "@/lib/content";
import { fillTemplate } from "@/lib/site-content";

export default async function Loading() {
  const content = await getSiteContent();
  return (
    <div className="min-h-[60dvh] flex flex-col items-center justify-center gap-4 px-4 py-16">
      <span className="w-14 h-14 rounded-full bg-[#f7e9ee] border border-[#f1e4e9] flex items-center justify-center animate-pulse">
        <span className="w-6 h-6 rounded-full border-2 border-[#c9829b] border-t-[#862543] animate-spin" />
      </span>
      <p className="text-sm text-[#8b8288]">{fillTemplate(content["loading.text"], {})}</p>
    </div>
  );
}
