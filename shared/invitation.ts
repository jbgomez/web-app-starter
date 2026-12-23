import { z } from "zod";

const text = z.string().trim().min(1).max(400);

function isTimeZone(value: string) {
  if (!/^[A-Za-z]/.test(value)) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

// Strip additional source properties before anything crosses the API.
export const invitationSchema = z.object({
  title: text,
  startsAt: z.iso
    .datetime({ offset: true })
    .refine((value) => Number.isFinite(Date.parse(value))),
  timeZone: z.string().trim().refine(isTimeZone),
  place: text,
  description: text.optional(),
  details: text,
});
export type Invitation = z.infer<typeof invitationSchema>;
