import { useEffect, useRef, useState, type ReactNode } from "react";

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs tracking-wide">
      <span className="text-muted-foreground">// </span>
      <span className="text-primary">{children}</span>
    </p>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "-40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      data-visible={visible}
      className="fade-up scroll-mt-24 border-t border-border py-16 md:py-20"
    >
      <div className="space-y-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 ${className}`}
    >
      {children}
    </div>
  );
}

export function Chip({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "teal" }) {
  const cls =
    tone === "teal"
      ? "border-accent-2/40 text-accent-2"
      : "border-border text-muted-foreground";
  return (
    <span className={`rounded-full border px-3 py-1 font-mono text-xs ${cls}`}>{children}</span>
  );
}

export function TimelineItem({
  period,
  title,
  org,
  meta,
  children,
}: {
  period: string;
  title: string;
  org: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative border-l border-border pl-6">
      <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary" />
      <p className="font-mono text-xs text-muted-foreground">{period}</p>
      <h3 className="mt-1 font-display text-lg font-bold">{title}</h3>
      <p className="text-sm text-foreground">{org}</p>
      {meta && <p className="mt-0.5 font-mono text-xs text-muted-foreground">{meta}</p>}
      {children}
    </div>
  );
}
