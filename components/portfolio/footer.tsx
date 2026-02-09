export default function Footer() {
  return (
    <footer className="border-t border-border/30 px-6 py-10 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground/60">
          &copy; {new Date().getFullYear()} PRATIKSHA WARANGULE
        </span>
        <span className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground/40">
          Crafted with intention
        </span>
      </div>
    </footer>
  )
}
