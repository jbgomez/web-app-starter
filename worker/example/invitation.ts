import type { Context } from "hono";
import { invitationSchema } from "../../shared/invitation";
import { event } from "./event";

export function getInvitation(c: Context) {
  const parsed = invitationSchema.safeParse(event);
  if (!parsed.success) return c.json({ error: "Invitation unavailable" }, 500);
  return c.json(parsed.data);
}
