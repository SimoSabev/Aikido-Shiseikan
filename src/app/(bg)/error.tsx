"use client";

import { ErrorView } from "@/components/ErrorView";

/** A Bulgarian page that failed to render, inside the site's header and footer. */
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorView locale="bg" onRetry={retry} />;
}
