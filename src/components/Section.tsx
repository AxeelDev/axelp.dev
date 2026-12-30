import Link from "next/link";

// One part of a page: its title hangs in the left margin, the content sits beside it.
export function Section({ id, title, href, label, className = "", children }: { id: string; title: string; href?: string; label?: string; className?: string; children: React.ReactNode }) {
  return <section className={`page-section margin-grid ${className}`} aria-labelledby={id}>
    <div className="section-heading"><h2 id={id}>{title}</h2>{href && <Link prefetch href={href}>{label}</Link>}</div>
    <div>{children}</div>
  </section>;
}
