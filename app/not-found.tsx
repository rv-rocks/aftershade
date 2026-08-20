import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <PageContainer className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-script text-3xl text-bronze">Oops</p>
      <h1 className="mt-3 font-serif text-4xl text-ink md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-stone">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Button href="/" className="mt-8">
        Back to Home
      </Button>
    </PageContainer>
  );
}