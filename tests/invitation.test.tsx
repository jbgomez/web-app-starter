import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { invitationSchema } from "../shared/invitation";
import app from "../worker";
import { event } from "../worker/example/event";
import { upcoming } from "@/features/invitation/domain";
import { presentInvitation } from "@/features/invitation/presenter";
import { Invitation } from "@/features/invitation/Invitation";

const args = {
  origin: "https://example.org/details?private=value#section",
  now: 0,
  locale: "en-US",
};
describe("Invitation", () => {
  it("decides at the instant, regardless of offset", () => {
    const start = Date.parse(event.startsAt);
    expect(upcoming(event.startsAt, start - 1)).toBe(true);
    expect(upcoming(event.startsAt, start)).toBe(false);
    expect(upcoming(event.startsAt, start + 1)).toBe(false);
  });
  it("handles daylight saving in the venue's zone", () => {
    const at = (startsAt: string) =>
      presentInvitation(
        { ...event, timeZone: "America/New_York", startsAt },
        args,
      );
    expect(at("2027-03-14T06:59:00Z").timeLabel).toMatch(/1:59.*EST/);
    expect(at("2027-03-14T07:00:00Z").timeLabel).toMatch(/3:00.*EDT/);
    expect(at("2027-03-14T07:00:00Z").dateLabel).toContain("March 14");
  });
  it("keeps the origin and drops route, query, fragment and private fields", () => {
    const parsed = invitationSchema.parse({
      ...event,
      description: undefined,
      internal: "private",
    });
    expect(parsed).not.toHaveProperty("internal");
    expect(presentInvitation(parsed, args)).toMatchObject({
      shareUrl: "https://example.org/",
      description: null,
    });
    for (const origin of ["javascript:alert(1)", "https://user@example.org"])
      expect(() => presentInvitation(parsed, { ...args, origin })).toThrow();
  });
  it.each([
    { title: " " },
    { startsAt: "2027-02-30T18:00:00Z" },
    { startsAt: "2027-01-02T20:00" },
    { timeZone: "Atlantis/West" },
    { timeZone: "+01:30" },
  ])("rejects invalid data %j", (invalid) => {
    expect(invitationSchema.safeParse({ ...event, ...invalid }).success).toBe(
      false,
    );
  });
  it("renders from a model alone", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <Invitation
          invitation={{
            title: "Demo",
            dateTime: "2027-05-17T13:00Z",
            dateLabel: "Test day",
            timeLabel: "Venue time",
            description: null,
            shareUrl: "https://example.org/",
            timingLabel: "You’re invited",
            place: "Hall",
            details: "Outside",
          }}
        />
      </MemoryRouter>,
    );
    expect(html).toContain("Test day");
    expect(html).toContain("Venue time");
    expect(html).toContain("<time");
  });
  it("serves only contracted fields and json errors", async () => {
    expect(await (await app.request("/api/health")).json()).toEqual({
      ok: true,
    });
    const data = await (await app.request("/api/invitation")).json();
    expect(invitationSchema.strict().parse(data)).toEqual(data);
    for (const path of ["/api", "/api/missing"]) {
      const response = await app.request(path);
      expect(response.status).toBe(404);
      expect(await response.json()).toEqual({ error: "Not found" });
    }
  });
  it("does not expose malformed event data", async () => {
    const mock = vi
      .spyOn(invitationSchema, "safeParse")
      .mockReturnValueOnce(invitationSchema.safeParse(null));
    try {
      const response = await app.request("/api/invitation");
      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({
        error: "Invitation unavailable",
      });
    } finally {
      mock.mockRestore();
    }
  });
});
