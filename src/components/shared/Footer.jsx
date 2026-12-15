import BrandLogo from './BrandLogo.jsx';



const footerLinks = [
  { label: 'Actualités', href: '/#actualites' },
  { label: 'Articles', href: '/articles' },
  { label: 'Météo', href: '/meteo' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandLogo compact />
            <p>La radio de votre région, au plus près de ce qui vous concerne.</p>
            <span className="footer-signature">L’info d’ici. Les voix d’ici.</span>
          </div>

          <div className="footer-column footer-contact">
            <h2>Nous contacter</h2>
            <p><PinIcon /> <span>Thala, gouvernorat de Kasserine<br />Tunisie</span></p>
            <p><PhoneIcon /> <a href="tel:+21677123456">+216 77 123 456</a></p>
            <p><MailIcon /> <a href="mailto:contact@radiotela.tn">contact@radiotela.tn</a></p>
          </div>

          <div className="footer-column">
            <h2>Navigation</h2>
            <ul className="footer-nav">
              {footerLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-social-column">
            <h2>Suivez-nous</h2>
            <div className="social-links">
              <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">f</a>
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><InstagramIcon /></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Radio Tela – Tous droits réservés</span>
          <div>
            <a href="/mentions-legales">Mentions légales</a>
            <a href="/politique-de-confidentialite">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PinIcon() {
  return <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>;
}
function PhoneIcon() {
  return <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1.5 4-2 1.7a15 15 0 0 0 5.8 5.8l1.7-2 4 1.5v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z"/></svg>;
}
function MailIcon() {
  return <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>;
}
function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.4" cy="6.8" r=".8" className="instagram-dot"/></svg>;
}
