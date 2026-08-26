import type { BreadcrumbItem } from "@/components/common/Breadcrumb";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";

type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
};

export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-white/40">
      <PageContainer className="py-12 sm:py-16">
        {breadcrumbs ? (
          <Breadcrumb items={breadcrumbs} className="mb-4" />
        ) : null}
        {eyebrow ? (
          <p className="font-script text-2xl text-accent">{eyebrow}</p>
        ) : null}
        <h1 className="mt-1 text-balance font-display text-4xl font-semibold text-ink sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </PageContainer>
    </section>
  );
}