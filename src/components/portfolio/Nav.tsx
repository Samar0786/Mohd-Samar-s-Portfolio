import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "education", label: "education" },
  { id: "awards", label: "awards" },
  { id: "research", label: "research" },
  { id: "projects", label: "projects" },
  { id: "resume", label: "résumé" },
  { id: "github", label: "github" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Nav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.3;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const last = SECTIONS[SECTIONS.length - 1];
      const first = SECTIONS[0];
      if (atBottom && last) {
        setActive(last.id);
        return;
      }
      let current = first ? first.id : "about";
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur md:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <a href="#top" className="font-display text-sm font-bold">
            Mohd Samar
          </a>
          <nav className="-mx-1 flex flex-1 gap-1 overflow-x-auto px-1">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`whitespace-nowrap rounded-md px-2 py-1 font-mono text-xs ${
                  active === s.id ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-56 flex-col justify-between border-r border-border bg-background px-6 py-10 md:flex">
        <div>
          <a href="#top" className="font-display text-lg font-bold leading-tight">
            Mohd Samar
          </a>
          <p className="mt-1 font-mono text-xs text-muted-foreground">full-stack developer</p>
          <nav className="mt-10 flex flex-col gap-1">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`rounded-md px-2 py-1.5 font-mono text-sm transition-colors ${
                  active === s.id
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
        <ThemeToggle />
      </aside>
    </>
  );
}
