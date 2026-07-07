export default function PageSection({ id, children, className = "" }) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto w-[min(1120px,calc(100%-40px))]">{children}</div>
    </section>
  );
}
