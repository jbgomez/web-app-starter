import { invitationSchema } from "../../../shared/invitation";
import { presentInvitation } from "./presenter";

export async function loadInvitation({
  locale,
  origin,
  signal,
  now = Date.now,
}: {
  locale: string;
  origin: string;
  signal: AbortSignal;
  now?: () => number;
}) {
  const response = await fetch("/api/invitation", { signal });
  if (!response.ok) throw new Error("Invitation unavailable");
  const event = invitationSchema.parse(await response.json());
  return presentInvitation(event, { locale, origin, now: now() });
}
