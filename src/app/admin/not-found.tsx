import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <h1 className="text-[22px] font-bold text-forest">Page not found</h1>
        <p className="mt-1 text-ink-2">That admin page doesn&apos;t exist.</p>
        <Link href="/admin" className="btn btn-primary mt-4">
          Back to enquiries
        </Link>
      </div>
    </div>
  );
}
