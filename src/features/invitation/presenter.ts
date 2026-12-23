import type { Invitation } from "../../../shared/invitation";
import { upcoming } from "./domain";

export type InvitationView = ReturnType<typeof presentInvitation>;
export function presentInvitation(
  event: Invitation,
  { locale, now, origin }: { locale: string; now: number; origin: string },
) {
  const url = new URL(origin);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw new Error("Invalid origin");
  const zone = { timeZone: event.timeZone };
  const start = new Date(event.startsAt);
  return {
    title: event.title,
    dateTime: event.startsAt,
    dateLabel: new Intl.DateTimeFormat(locale, {
      ...zone,
      dateStyle: "full",
    }).format(start),
    timeLabel: new Intl.DateTimeFormat(locale, {
      ...zone,
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(start),
    place: event.place,
    description: event.description ?? null,
    details: event.details,
    shareUrl: url.origin + "/",
    timingLabel: upcoming(event.startsAt, now)
      ? "You’re invited"
      : "Start time has passed",
  } as const;
}
