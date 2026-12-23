export function upcoming(startsAt: string, now: number) {
  return Date.parse(startsAt) > now;
}
