import { createFileRoute } from "@tanstack/react-router";
import { PolicyDocument } from "@/components/house/DraftPage";
import { pageHead, policies } from "@/lib/house-pages";

const policy = policies["terms"];

export const Route = createFileRoute("/terms")({
  head: () => pageHead(`${policy.title} (draft)`, policy.summary, policy.path),
  component: () => <PolicyDocument policy={policy} />,
});
