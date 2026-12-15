export default function SectionHeading({ title, subtitle, linkLabel, linkHref = '#', controls }) {
  return (
    <div className="section-heading-row">
      <div className="section-heading-copy">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      <div className="section-heading-actions">
        {controls}
        {linkLabel && <a className="section-link" href={linkHref}>{linkLabel}<span aria-hidden="true"> →</span></a>}
      </div>
    </div>
  );
}
