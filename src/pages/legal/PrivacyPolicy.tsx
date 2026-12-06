import { LegalPage, LegalSection } from './LegalPage';

export function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Understand what information Paisaro collects, why we collect it, and how you can manage your privacy."
    >
      <LegalSection title="1. Introduction">
        <p>
          Paisaro is an upcoming India-first personal money
          management application. This Privacy Policy applies
          to our pre-launch website and early access
          registration services. Paisaro is independently owned and
          operated by an individual in India.
        </p>

        <p>
          It does not cover future mobile application features,
          bank integrations or financial account services.
          Separate or updated privacy notices will be provided
          before those services become available.
        </p>
      </LegalSection>

      <LegalSection title="2. Information we collect">
        <p>
          When you register for early access, we may collect
          the following information:
        </p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Your name.</li>
          <li>Your email address.</li>
          <li>Your optional marketing consent and consent date.</li>
          <li>Your registration date and time.</li>
          <li>Registration source and campaign tracking parameters.</li>
          <li>Welcome email processing and delivery-related records.</li>
        </ul>

        <p>
          Security and hosting providers may also process
          technical information, including IP addresses,
          browser information and security verification signals.
        </p>
      </LegalSection>

      <LegalSection title="3. Financial information">
        <p>
          Our current early access form does not request bank
          account details, passwords, UPI PINs, OTPs, card
          numbers or financial transaction histories.
        </p>

        <p>
          The website's interactive financial calculator
          performs calculations in your browser. Calculator
          inputs are not submitted to our waitlist API.
        </p>
      </LegalSection>

      <LegalSection title="4. How we use your information">
        <ul className="list-disc space-y-1 pl-6">
          <li>Manage your early access registration.</li>
          <li>Prevent duplicate registrations.</li>
          <li>Send registration confirmations.</li>
          <li>Notify you about your early access invitation.</li>
          <li>Prevent spam, abuse and automated registrations.</li>
          <li>Understand registration sources and campaign performance.</li>
          <li>Send optional marketing communications when you consent.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Marketing communications">
        <p>
          Marketing consent is optional and is not required
          to join the Paisaro waitlist.
        </p>

        <p>
          You may withdraw your marketing consent at any time
          by emailing privacy@paisaro.co.in. Any future marketing
          emails will also include an unsubscribe mechanism.
        </p>

        <p>
          Registration confirmations and communications
          necessary to manage your early access request are
          separate from optional marketing communications.
        </p>
      </LegalSection>

      <LegalSection title="6. Third-party service providers">
        <p>
          Paisaro uses external infrastructure and service
          providers to operate its website and waitlist.
          These may include:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Neon — PostgreSQL database hosting.
          </li>
          <li>
            Resend — transactional email processing.
          </li>
          <li>
            Cloudflare Turnstile — security verification
            and automated abuse prevention.
          </li>
          <li>
            Cloudflare Workers — website hosting.
          </li>
          <li>Render — backend API hosting.</li>
          <li>Google Analytics — optional website usage measurement when you consent.</li>
          <li>
            Zoho Mail — customer communication and support.
          </li>
        </ul>

        <p>
          These providers may process information necessary
          to deliver their respective services, subject to
          their applicable terms and privacy policies.
        </p>

        <p>
          Information may be processed in countries outside
          India, subject to applicable legal requirements.
        </p>
      </LegalSection>

      <LegalSection title="7. Cookies and tracking">
        <p>
          Security services may use cookies, browser storage
          or other technical mechanisms to verify legitimate
          visitors and prevent abuse.
        </p>

        <p>
          Campaign parameters included in registration links
          may be stored with your registration to help us
          understand how visitors discover Paisaro.
        </p>

        <p>
          With your permission, Google Analytics uses cookies and processes
          device, browser, and website usage information to measure visits
          and feature interactions. We do not intentionally send your name,
          email or calculator financial values to Google Analytics.
          You can reject or withdraw optional analytics at any time using
          Cookie preferences. Your choice is stored in your browser and
          does not affect your ability to register. Withdrawal stops future
          analytics collection on this browser; it does not erase data already collected.
        </p>
      </LegalSection>

      <LegalSection title="8. Data sharing">
        <p>
          Paisaro does not sell waitlist registration
          information to advertisers or data brokers.
        </p>

        <p>
          Information may be shared with service providers
          necessary to operate our services, or where
          disclosure is required by applicable law.
        </p>
      </LegalSection>

      <LegalSection title="9. Data security">
        <p>
          We use technical and organisational safeguards
          designed to protect registration information,
          including request validation, duplicate prevention,
          rate limiting and automated abuse protection.
        </p>

        <p>
          No online service can guarantee absolute security.
          We work to improve our safeguards as Paisaro develops.
        </p>
      </LegalSection>

      <LegalSection title="10. Data retention">
        <p>
          Registration information is retained for as long as
          reasonably necessary to manage the early access
          programme, fulfil the purposes described in this
          policy and comply with applicable legal obligations.
        </p>

        <p>
          You may request removal from the waitlist and
          deletion of your personal information, subject to
          applicable legal retention requirements.
        </p>
      </LegalSection>

      <LegalSection title="11. Your privacy choices">
        <p>
          Subject to applicable law, you may request access
          to your personal information, correction of
          inaccurate information, deletion of information,
          withdrawal of consent or resolution of a privacy
          grievance.
        </p>

        <p>
          We may need to verify your identity before
          processing certain requests.
        </p>
      </LegalSection>

      <LegalSection title="12. Children's privacy">
        <p>
          Our current early access programme is intended
          for individuals aged 18 years or older.
          We do not knowingly seek registration information
          from children.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to this policy">
        <p>
          We may update this Privacy Policy as Paisaro
          develops. Updated versions will be published on
          this page with a revised date. Additional notice
          or consent will be provided where required.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact and grievances">
        <p>
          For privacy questions, correction requests,
          deletion requests or grievances, please contact
          the Paisaro team.
        </p>

        <p className="rounded-xl bg-[#F6F8F4] p-4">
          Privacy and grievance contact:{' '}
          <a href="mailto:privacy@paisaro.co.in" className="break-all font-semibold text-[#103E30] underline">
            privacy@paisaro.co.in
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
