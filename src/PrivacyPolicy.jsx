import { siteConfig } from './siteConfig'

export function PrivacyPolicy() {
  const {
    appName,
    publisherName,
    privacyEmail,
    siteUrl,
    privacyEffectiveDate,
  } = siteConfig

  return (
    <article className="policy" aria-labelledby="privacy-heading">
      <p className="policy-meta">
        Effective date: <strong>{privacyEffectiveDate}</strong>
      </p>
      <p>
        {publisherName} (“we”, “us”, or “our”) operates the mobile application{' '}
        <strong>{appName}</strong> (the “App”). This Privacy Policy describes how
        we collect, use, disclose, and safeguard information when you use the App
        or contact us for support. It is intended to meet common expectations for
        listings on the Apple App Store and Google Play, including transparency
        about data practices. If you do not agree with this policy, please do not
        use the App.
      </p>

      <h3 id="privacy-scope">1. Scope</h3>
      <p>
        This policy applies to the App and to information collected through the
        support channels we list on our website at{' '}
        <a href={siteUrl}>{siteUrl}</a>. It does not apply to third-party sites,
        services, or apps that we do not control.
      </p>

      <h3>2. Information we collect</h3>
      <p>We aim to collect only what we need to run the App and help you.</p>
      <ul>
        <li>
          <strong>Information you provide.</strong> If you email us for support
          or feedback, we receive your email address, the contents of your
          message, and any attachments you send.
        </li>
        <li>
          <strong>App technical data.</strong> Like most apps, our hosting and
          distribution partners (Apple and Google) process limited device and
          diagnostics data according to their own policies when you download,
          update, or use the App. We may also receive aggregated crash or
          performance reports if you have enabled sharing of diagnostics with
          developers on your device, or if we use an approved analytics or crash
          reporting tool. Such data is typically not used to identify you
          personally.
        </li>
        <li>
          <strong>Usage and preferences in the App.</strong> Settings or
          favorites you save may be stored on your device. We do not receive that
          information unless you explicitly share it with us (for example in a
          support request) or unless a future version of the App clearly
          discloses cloud sync or similar features.
        </li>
      </ul>
      <p>
        We do <strong>not</strong> require you to create an account to use core
        features of the App unless we state otherwise in the App. We do{' '}
        <strong>not</strong> sell your personal information.
      </p>

      <h3>3. How we use information</h3>
      <ul>
        <li>Provide, maintain, and improve the App and audio playback features.</li>
        <li>Respond to support requests and communicate about the App.</li>
        <li>
          Diagnose crashes, fix bugs, and understand aggregate usage to improve
          stability and performance.
        </li>
        <li>Comply with law, enforce our terms, and protect rights and safety.</li>
      </ul>

      <h3>4. Legal bases (EEA, UK, and similar regions)</h3>
      <p>
        Where the GDPR or UK GDPR applies, we rely on: (a) performance of a
        contract or steps at your request (providing the App); (b) our legitimate
        interests in operating, securing, and improving the App, provided those
        interests are not overridden by your rights; and (c) consent where
        required (for example, for optional analytics if we offer them).
      </p>

      <h3>5. Sharing of information</h3>
      <p>We may share information only as follows:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who assist us (e.g. email, crash
          reporting, or analytics), bound by confidentiality and processing
          agreements where required by law.
        </li>
        <li>
          <strong>Apple and Google</strong> as platform and distribution
          partners, according to their policies and your device settings.
        </li>
        <li>
          <strong>Legal and safety</strong> if we believe disclosure is required
          by law, regulation, legal process, or to protect users or the public.
        </li>
        <li>
          <strong>Business transfers</strong> in connection with a merger,
          acquisition, or sale of assets, with notice as required by law.
        </li>
      </ul>

      <h3>6. Data retention</h3>
      <p>
        We retain support emails and related correspondence for as long as
        needed to resolve your request and for legitimate business or legal
        purposes. Aggregated or de-identified information may be retained
        longer. Device-stored preferences remain on your device until you delete
        the App or clear app data.
      </p>

      <h3>7. Security</h3>
      <p>
        We use reasonable administrative, technical, and organizational measures
        appropriate to the nature of the information we handle. No method of
        transmission or storage is completely secure.
      </p>

      <h3>8. Children’s privacy</h3>
      <p>
        The App is not directed at children under 13 (or the minimum age required
        in your jurisdiction), and we do not knowingly collect personal
        information from children. If you believe a child has provided us
        personal information, contact us at{' '}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a> and we will take
        appropriate steps.
      </p>

      <h3>9. International users</h3>
      <p>
        If you use the App from outside the country where we operate, your
        information may be processed in countries that may have different data
        protection laws. Where required, we use appropriate safeguards (such as
        standard contractual clauses) for transfers.
      </p>

      <h3>10. Your privacy rights</h3>
      <p>
        Depending on where you live, you may have rights to access, correct,
        delete, or restrict processing of your personal information, to object
        to certain processing, to data portability, and to withdraw consent
        where processing is based on consent. You may also have the right to
        lodge a complaint with a supervisory authority.
      </p>
      <p>
        California residents: under the CCPA/CPRA, we do not sell or share
        personal information as those terms are defined by California law. You may
        have rights to know, delete, and correct personal information, and to
        limit use of sensitive personal information if applicable. To exercise
        rights, email{' '}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a> with “California
        Privacy Request” in the subject line.
      </p>

      <h3>11. Changes to this policy</h3>
      <p>
        We may update this Privacy Policy from time to time. We will post the
        updated version on this page and update the effective date above.
        Material changes may be communicated through the App or store listing
        where appropriate.
      </p>

      <h3>12. Contact us</h3>
      <p>
        For privacy questions or requests, contact {publisherName} at{' '}
        <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>.
      </p>
    </article>
  )
}
