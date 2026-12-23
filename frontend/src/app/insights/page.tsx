import Link from "next/link";
import InsightsExperience from "./_components/InsightsExperience";

export default function InsightsPage() {
  return (
    <div className="bg-white text-neutral-950">
      <InsightsExperience />

      <section className="bg-[#47216B] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-tight leading-[1.12] max-w-2xl text-balance">Working on something we have not covered?</h2>
          <Link href="/contact" className="self-start lg:self-auto shrink-0 bg-white hover:bg-[#EFEAF6] text-[#47216B] font-semibold text-base px-7 py-4 transition-colors">
            Ask our team
          </Link>
        </div>
      </section>
    </div>
  );
}
