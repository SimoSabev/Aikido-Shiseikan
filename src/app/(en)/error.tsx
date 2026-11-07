"use client";

import { ErrorView } from "@/components/ErrorView";

/** An English page that failed to render, inside the site's header and footer. */
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorView locale="en" onRetry={retry} />;
}
