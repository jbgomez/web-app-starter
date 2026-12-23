import { useRef, useState, useEffect } from "react";
import { Link2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyInvitationLink({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "pending" | "copied" | "manual">(
    "idle",
  );
  const manual = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state === "manual") manual.current?.select();
    if (state === "copied") {
      const reset = setTimeout(() => setState("idle"), 3000);
      return () => clearTimeout(reset);
    }
  }, [state]);
  async function copy() {
    setState("pending");
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("manual");
    }
  }
  return (
    <div className="copy">
      <Button onClick={copy} pending={state === "pending"}>
        {state === "copied" ? (
          <>
            <Check size={19} aria-hidden />
            Link copied
          </>
        ) : (
          <>
            <Link2 size={19} aria-hidden />
            Copy invitation link
          </>
        )}
      </Button>
      <span className="sr-only" role="status">
        {state === "copied"
          ? "Invitation link copied."
          : state === "manual"
            ? "Automatic copy unavailable. Select the link to copy it."
            : ""}
      </span>
      {state === "manual" && (
        <label className="manual">
          Copy this link manually
          <input
            dir="ltr"
            ref={manual}
            readOnly
            value={url}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
    </div>
  );
}
