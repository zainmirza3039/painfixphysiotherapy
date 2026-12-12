import { createFileRoute, notFound } from "@tanstack/react-router";

// This retired local landing URL intentionally returns 404.
export const Route = createFileRoute("/best-physiotherapist-in-multan")({
  beforeLoad: () => {
    throw notFound();
  },
  component: () => null,
});
