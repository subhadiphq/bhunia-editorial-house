import { createFileRoute } from "@tanstack/react-router";
import { PolicyDocument } from "@/components/house/DraftPage";
import { pageHead, policies } from "@/lib/house-pages";

const policy = policies["shipping-returns"];

export const Route = createFileRoute("/shipping-returns")({
  head: () => pageHead(`${policy.title} (draft)`, policy.summary, policy.path),
  component: () => <PolicyDocument policy={policy} />,
});
