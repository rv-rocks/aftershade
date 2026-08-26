import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <PageContainer size="md" className="py-24 text-center sm:py-32">
      <p className="font-script text-3xl text-accent">Oops</p>
      <h1 className="mt-2 font-display text-5xl font-semibold text-ink">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-pretty text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
        Let&apos;s get you back to the gallery.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/">Back to Home</Button>
        <Button href="/gallery" variant="outline">
          View Gallery
        </Button>
      </div>
    </PageContainer>
  );
}