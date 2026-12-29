import { useId, useState, type ReactNode } from "preact/compat";
import { cn } from "../lib/cn.js";

export function Tooltip({
  children,
  label = "More information",
  trigger,
  className,
}: {
  children: ReactNode;
  label?: string;
  trigger?: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      data-slot="tooltip"
      className={cn("pui-tip", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className="pui-tip-trigger"
        aria-label={label}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
      >
        {trigger ?? "?"}
      </button>
        {open ? (
          <span
            id={id}
            role="tooltip"
            className="pui-tip-content"
          >
            {children}
          </span>
        ) : null}
    </span>
  );
}

