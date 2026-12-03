import { createFileRoute } from "@tanstack/react-router";
import { PolicyDocument } from "@/components/house/DraftPage";
import { pageHead, policies } from "@/lib/house-pages";

const policy = policies["privacy"];

export const Route = createFileRoute("/privacy")({
  head: () => pageHead(`${policy.title} (draft)`, policy.summary, policy.path),
  component: () => <PolicyDocument policy={policy} />,
});
