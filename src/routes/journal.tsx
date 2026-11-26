import { createFileRoute, Outlet } from "@tanstack/react-router";
import { JournalSubnav } from "@/components/journal/JournalParts";

export const Route = createFileRoute("/journal")({
  component: JournalLayout,
});

function JournalLayout() {
  return (
    <>
      <JournalSubnav />
      <Outlet />
    </>
  );
}
