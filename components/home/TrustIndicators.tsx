import { PageContainer } from "@/components/layout/PageContainer";
import { trustIndicators } from "@/data/site";

export function TrustIndicators() {
  return (
    <section aria-label="Why customers trust us" className="border-b border-line bg-cream">
      <PageContainer className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 sm:grid-cols-3 lg:grid-cols-5">
        {trustIndicators.map((item) => (
          <p
            key={item}
            className="flex items-center gap-2 text-[13px] font-medium text-stone"
          >
            <span aria-hidden="true" className="h-px w-4 bg-bronze" />
            {item}
          </p>
        ))}
      </PageContainer>
    </section>
  );
}