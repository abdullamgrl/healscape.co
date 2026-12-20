import { ButtonLink } from "@/components/ui/buttons";

export default function NotFound() {
  return (
    <div className="wrap py-10">
      <div className="badge">Page not found</div>
      <h1 className="h1 h1-page mb-4">We couldn&apos;t find that page.</h1>
      <p className="lede mb-6 max-w-[560px]">The link may be old or mistyped. These pages might help:</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/" arrow>
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/specialities" variant="outline">
          Specialities
        </ButtonLink>
        <ButtonLink href="/enquiry" variant="outline">
          Start your enquiry
        </ButtonLink>
      </div>
    </div>
  );
}
