import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Gallery() {
  const [count, setCount] = useState(0);
  return (
    <div className="grid w-full gap-6 lg:grid-cols-2">
      {(["light", "dark"] as const).map((mode) => (
        <section
          data-appearance={mode}
          className="grid gap-4 bg-card p-6 text-card-foreground"
          key={mode}
        >
          <h1>Primitive workshop · {mode}</h1>
          <Button onClick={() => setCount((n) => n + 1)}>
            Activate with Enter or Space
          </Button>
          <Button pending>Saving…</Button>
          <Button disabled>Unavailable</Button>
          <Button variant="link" onClick={() => setCount(0)}>
            Reset the number of actions and return to the initial state
          </Button>
          <p role="status" className="bg-success text-success-foreground">
            Actions completed · {count}
          </p>
          <p className="bg-destructive text-destructive-foreground">
            Connection lost. Please retry.
          </p>
        </section>
      ))}
    </div>
  );
}
