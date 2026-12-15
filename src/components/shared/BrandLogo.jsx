export default function BrandLogo({ compact = false }) {
  return (
    <a className={`brand-logo${compact ? ' brand-logo--compact' : ''}`} href="/#accueil" aria-label="Radio Tela — Accueil">
      <span className="brand-mark" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      <span className="brand-word">Radio <b>Tela</b></span>
    </a>
  );
}
