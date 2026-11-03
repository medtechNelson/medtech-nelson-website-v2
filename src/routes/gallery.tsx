import { createFileRoute } from "@tanstack/react-router";
import InTheRoom from "@/components/InTheRoom";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("In the room", "Nelson on stage, on panels and with partners: UNDP Timbuktoo, HealthTech Hub Africa, JICA and more."),
  component: InTheRoomPage,
});

function InTheRoomPage() {
  return (
    <PageShell current="/gallery">
      <InTheRoom />
    </PageShell>
  );
}
