import { Hono } from "hono";
import { getInvitation } from "./example/invitation";

const app = new Hono();
app.get("/api/health", (c) => c.json({ ok: true }));
app.get("/api/invitation", getInvitation);
app.notFound((c) => c.json({ error: "Not found" }, 404));
app.onError((_error, c) => c.json({ error: "Request failed" }, 500));
export default app;
