import { cn } from "@/lib/utils";
import { SHOW_TODOS, isTodo, type Text } from "@/content/projects";

/** Clearly marked placeholder for content that hasn't been supplied yet (dev only). */
export function TodoNote({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!SHOW_TODOS) return null;
  return (
    <span
      className={cn(
        "inline-block rounded-sm border border-dashed border-accent-decorative bg-muted px-2 py-1 font-sans text-caption text-foreground",
        className,
      )}
    >
      <strong className="font-semibold text-accent">TODO:</strong> {children}
    </span>
  );
}

/** Renders a `Text` value: plain string, or a TODO note (hidden in production). */
export function TextValue({ value, className }: { value: Text; className?: string }) {
  if (isTodo(value)) return <TodoNote className={className}>{value.todo}</TodoNote>;
  return <span className={className}>{value}</span>;
}
