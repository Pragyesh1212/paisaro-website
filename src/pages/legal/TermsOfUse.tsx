import { LegalPage, LegalSection } from './LegalPage';

export function TermsOfUse() {
  return (
    <LegalPage
      title="Terms of Use"
      description="Terms governing your use of the Paisaro pre-launch website and early access programme."
    >
      <LegalSection title="1. About Paisaro">
        <p>
          Paisaro is an upcoming personal money management
          application designed to help individuals understand,
          organise and plan their everyday finances.
        </p>

        <p>
          These terms apply to the pre-launch website,
          interactive demonstrations and early access
          registration services. Paisaro is an independently owned
          and operated project based in India.
        </p>
      </LegalSection>

      <LegalSection title="2. Eligibility">
        <p>
          The current early access programme is intended
          for individuals aged 18 years or older.
          By registering, you confirm that you meet this
          eligibility requirement.
        </p>
      </LegalSection>

      <LegalSection title="3. Early access registration">
        <p>
          Joining the waitlist is free and does not require
          payment or the purchase of any subscription.
        </p>

        <p>
          Registration does not guarantee immediate access,
          a specific release date, priority access or the
          availability of any particular feature.
        </p>

        <p>
          You agree to provide accurate registration details
          and an email address that you are authorised to use.
        </p>
      </LegalSection>

      <LegalSection title="4. Pre-launch product information">
        <p>
          Product screenshots, interface demonstrations,
          financial scenarios and future feature descriptions
          are illustrative and may change during development.
        </p>

        <p>
          Planned features, pricing, supported platforms and
          release schedules may be modified before launch.
        </p>
      </LegalSection>

      <LegalSection title="5. Financial disclaimer">
        <p>
          Paisaro is not a bank, payment gateway, lending
          platform, stock broker or investment advisory service.
        </p>

        <p>
          Information and calculator results provided on
          this website are intended for general informational
          and budgeting purposes only.
        </p>

        <p>
          Calculator results are estimates based on the
          information entered by the visitor and should not
          be treated as guarantees of financial outcomes
          or personalised financial advice.
        </p>
      </LegalSection>

      <LegalSection title="6. Acceptable use">
        <p>You must not use the website to:</p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Submit fraudulent or unauthorised registrations.</li>
          <li>Impersonate another individual.</li>
          <li>Send spam or automated abusive requests.</li>
          <li>Attempt to bypass security verification.</li>
          <li>Access information without authorisation.</li>
          <li>Disrupt or damage the website or its infrastructure.</li>
          <li>Engage in unlawful activity.</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Intellectual property">
        <p>
          Paisaro branding, original website designs,
          written content and original product materials
          are protected by applicable intellectual
          property laws.
        </p>

        <p>
          Third-party materials remain subject to the
          rights and licences of their respective owners.
        </p>
      </LegalSection>

      <LegalSection title="8. Privacy and communications">
        <p>
          Our handling of personal information is described
          in the{' '}
          <a
            href="/privacy"
            className="font-semibold text-[#103E30] underline"
          >
            Privacy Policy
          </a>
          .
        </p>

        <p>
          Optional marketing communications are separate
          from communications required to manage your
          early access registration.
        </p>
      </LegalSection>

      <LegalSection title="9. Service availability">
        <p>
          The website and early access services may be
          updated, interrupted or temporarily unavailable
          during development or maintenance.
        </p>

        <p>
          We do not guarantee uninterrupted availability
          or error-free operation.
        </p>
      </LegalSection>

      <LegalSection title="10. Limitation of liability">
        <p>
          To the extent permitted by applicable law,
          Paisaro is not responsible for financial decisions
          made solely on the basis of illustrative website
          content or estimated calculator results.
        </p>

        <p>
          Nothing in these terms excludes rights or
          liabilities that cannot lawfully be excluded.
        </p>
      </LegalSection>

      <LegalSection title="11. Applicable law">
        <p>
          These terms are governed by applicable laws
          of India, without limiting any mandatory rights
          available to users under applicable law.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes to these terms">
        <p>
          We may update these terms as the website and
          product develop. The latest version will be
          published on this page.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          For questions about these terms, please contact
          the Paisaro team.
        </p>

        <p className="rounded-xl bg-[#F6F8F4] p-4">
          General enquiries:{' '}
          <a href="mailto:hello@paisaro.co.in" className="break-all font-semibold text-[#103E30] underline">
            hello@paisaro.co.in
          </a>
          <br />
          Support:{' '}
          <a href="mailto:support@paisaro.co.in" className="break-all font-semibold text-[#103E30] underline">
            support@paisaro.co.in
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
