import Link from "@/components/InstantLink";

// One part of a page: its title and link on one line, the content below.
export function Section({ id, title, href, label, className = "", children }: { id: string; title: string; href?: string; label?: string; className?: string; children: React.ReactNode }) {
  return <section className={`page-section ${className}`} aria-labelledby={id}>
    <div className="section-heading"><h2 id={id}>{title}</h2>{href && <Link href={href}>{label}</Link>}</div>
    <div>{children}</div>
  </section>;
}
