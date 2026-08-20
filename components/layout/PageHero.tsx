import { Breadcrumb, type BreadcrumbItem } from "@/components/common/Breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs?: BreadcrumbItem[];
}

export function PageHero({ title, description, crumbs }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-paper">
      <PageContainer className="py-12 md:py-16">
        {crumbs && <Breadcrumb items={crumbs} />}
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone md:text-lg">
            {description}
          </p>
        )}
      </PageContainer>
    </section>
  );
}