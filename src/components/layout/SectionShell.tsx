import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionShell({ id, children, className }: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("universe-section mx-auto max-w-7xl scroll-mt-24", className)}
      aria-labelledby={`${id}-heading`}
    >
      {children}
    </section>
  );
}
