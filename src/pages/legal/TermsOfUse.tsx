import { useGlobalCopy, safeContentLink } from '../../components/content/GlobalCopy';
import { LegalPage, LegalSection } from './LegalPage';

export function TermsOfUse() {
  const copy = useGlobalCopy('global-terms');
  const link = (key:string) => safeContentLink(copy(key));
  return (
    <LegalPage
      title={copy("f0")}
      description={copy("f1")}
    >
      <LegalSection title={copy("f2")}>
        <p>{copy("f3")}</p>

        <p>{copy("f4")}</p>
      </LegalSection>

      <LegalSection title={copy("f5")}>
        <p>{copy("f6")}</p>
      </LegalSection>

      <LegalSection title={copy("f7")}>
        <p>{copy("f8")}</p>

        <p>{copy("f9")}</p>

        <p>{copy("f10")}</p>
      </LegalSection>

      <LegalSection title={copy("f11")}>
        <p>{copy("f12")}</p>

        <p>{copy("f13")}</p>
      </LegalSection>

      <LegalSection title={copy("f14")}>
        <p>{copy("f15")}</p>

        <p>{copy("f16")}</p>

        <p>{copy("f17")}</p>
      </LegalSection>

      <LegalSection title={copy("f18")}>
        <p>{copy("f19")}</p>

        <ul className="list-disc space-y-1 pl-6">
          <li>{copy("f20")}</li>
          <li>{copy("f21")}</li>
          <li>{copy("f22")}</li>
          <li>{copy("f23")}</li>
          <li>{copy("f24")}</li>
          <li>{copy("f25")}</li>
          <li>{copy("f26")}</li>
        </ul>
      </LegalSection>

      <LegalSection title={copy("f27")}>
        <p>{copy("f28")}</p>

        <p>{copy("f29")}</p>
      </LegalSection>

      <LegalSection title={copy("f30")}>
        <p>{copy("f31")}{' '}
          <a
            href={link("f32")}
            className="font-semibold text-[#103E30] underline"
          >{copy("f33")}</a>{copy("f34")}</p>

        <p>{copy("f35")}</p>
      </LegalSection>

      <LegalSection title={copy("f36")}>
        <p>{copy("f37")}</p>

        <p>{copy("f38")}</p>
      </LegalSection>

      <LegalSection title={copy("f39")}>
        <p>{copy("f40")}</p>

        <p>{copy("f41")}</p>
      </LegalSection>

      <LegalSection title={copy("f42")}>
        <p>{copy("f43")}</p>
      </LegalSection>

      <LegalSection title={copy("f44")}>
        <p>{copy("f45")}</p>
      </LegalSection>

      <LegalSection title={copy("f46")}>
        <p>{copy("f47")}</p>

        <p className="rounded-xl bg-[#F6F8F4] p-4">{copy("f48")}{' '}
          <a href={link("f49")} className="break-all font-semibold text-[#103E30] underline">{copy("f50")}</a>
          <br />{copy("f51")}{' '}
          <a href={link("f52")} className="break-all font-semibold text-[#103E30] underline">{copy("f53")}</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
