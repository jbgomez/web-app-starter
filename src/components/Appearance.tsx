import { Monitor, Sun, Moon } from "lucide-react";
import { useState } from "react";

const modes = [
  ["system", "System", Monitor],
  ["light", "Light", Sun],
  ["dark", "Dark", Moon],
] as const;
export function Appearance() {
  const [mode, setMode] = useState(
    () => document.documentElement.dataset.appearance ?? "system",
  );
  function choose(value: string) {
    document.documentElement.dataset.appearance = value;
    setMode(value);
    try {
      localStorage.setItem("appearance", value);
    } catch {
      /* Keep using the document preference. */
    }
  }
  return (
    <fieldset className="picker">
      <legend className="sr-only">Appearance</legend>
      {modes.map(([value, label, Icon]) => (
        <label key={value}>
          <input
            type="radio"
            name="appearance"
            value={value}
            checked={mode === value}
            onChange={() => choose(value)}
            className="sr-only"
          />
          <span>
            <Icon size={16} aria-hidden />
            {label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
