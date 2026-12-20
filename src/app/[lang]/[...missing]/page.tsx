import { notFound } from "next/navigation";

/** Any address that isn't a page shows the website's own "page not found", in the right language. */
export default function Missing() {
  notFound();
}
