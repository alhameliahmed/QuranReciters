import { siteConfig } from './siteConfig'
import { PrivacyPolicy } from './PrivacyPolicy'
import './App.css'

function App() {
  const { appName, shortDescription, publisherName, supportEmail, privacyEmail } =
    siteConfig

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="header-inner">
          <span className="logo-mark" aria-hidden="true">
            QR
          </span>
          <span className="brand">{appName}</span>
          <nav className="nav" aria-label="Page sections">
            <a href="#support">Support</a>
            <a href="#privacy">Privacy</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">Official app page</p>
          <h1 id="hero-title">{appName}</h1>
          <p className="lead">{shortDescription}</p>
          <p className="stores">
            Available on the{' '}
            <span className="store-name">Apple App Store</span> and{' '}
            <span className="store-name">Google Play</span>.
          </p>
        </section>

        <section id="support" className="section card-block" aria-labelledby="support-title">
          <h2 id="support-title">Support &amp; contact</h2>
          <p className="section-intro">
            Questions, bugs, or feedback? Use the contacts below to reach the
            publisher of {appName}.
          </p>
          <ul className="contact-list">
            <li>
              <span className="contact-label">Publisher</span>
              <span className="contact-value">{publisherName}</span>
            </li>
            <li>
              <span className="contact-label">Support email</span>
              <a className="contact-value link" href={`mailto:${supportEmail}`}>
                {supportEmail}
              </a>
            </li>
            <li>
              <span className="contact-label">Privacy &amp; data requests</span>
              <a className="contact-value link" href={`mailto:${privacyEmail}`}>
                {privacyEmail}
              </a>
            </li>
          </ul>
        </section>

        <section id="privacy" className="section policy-section" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Privacy policy</h2>
          <p className="section-intro policy-intro">
            The following policy is written for transparency on the App Store and
            Google Play. Review it with qualified legal counsel to ensure it
            matches your actual data practices, third-party SDKs, and regional
            laws.
          </p>
          <PrivacyPolicy />
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {publisherName}. {appName}.
        </p>
      </footer>
    </div>
  )
}

export default App
