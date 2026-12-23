import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Invitation } from "./Invitation";
import { loadInvitation } from "./load";
import type { InvitationView } from "./presenter";

type State =
  | { status: "loading" | "error" }
  | { status: "ready"; invitation: InvitationView };

export function InvitationRoute({ details = false }: { details?: boolean }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const refresh = () => retry((n) => n + 1);
    let timer: number | undefined;
    void loadInvitation({
      origin: location.origin,
      locale: navigator.language,
      signal,
    })
      .then((invitation) => {
        if (signal.aborted) return;
        setState({ status: "ready", invitation });
        const untilStart = Date.parse(invitation.dateTime) - Date.now();
        if (untilStart > 0)
          timer = window.setTimeout(
            refresh,
            Math.min(2_147_483_647, untilStart),
          );
      })
      .catch(() => {
        if (!signal.aborted) setState({ status: "error" });
      });
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [attempt]);
  if (state.status === "ready")
    return (
      <>
        <title>
          {details
            ? "Evening details · " + state.invitation.title
            : state.invitation.title}
        </title>
        <Invitation details={details} invitation={state.invitation} />
      </>
    );
  if (state.status === "loading")
    return <p role="status">Opening invitation…</p>;
  return (
    <div>
      <p role="alert">
        We couldn’t load the invitation. Check your connection and try again.
      </p>
      <Button
        onClick={() => {
          setState({ status: "loading" });
          retry((n) => n + 1);
        }}
      >
        Try again
      </Button>
    </div>
  );
}
