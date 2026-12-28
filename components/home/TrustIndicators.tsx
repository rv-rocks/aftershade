import { trustIndicators } from "@/data/site";
import { PageContainer } from "@/components/layout/PageContainer";

export function TrustIndicators() {
  return (
    <section className="border-y border-line bg-white/40">
      <PageContainer className="py-10">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 xl:gap-x-6">
          {trustIndicators.map((item, index) => (
            <li key={item} className="flex items-center gap-6">
              <span className="text-sm font-medium uppercase tracking-widest text-muted">
                {item}
              </span>
              {index < trustIndicators.length - 1 ? (
                <span aria-hidden="true" className="hidden h-4 w-px bg-line xl:block" />
              ) : null}
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}