export default function ImagePlaceholder({ label = 'Image à ajouter', tone = 'default', className = '' }) {
  
  return (
    <div className={`image-placeholder image-placeholder--${tone} ${className}`} role="img" aria-label={label}>
      <svg className="placeholder-icon" viewBox="0 0 44 36" aria-hidden="true">
        <rect x="2.5" y="2.5" width="39" height="31" rx="4" />
        <circle cx="30" cy="12" r="3.2" />
        <path d="m5 29 11-11 7 7 5-5 11 10" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
