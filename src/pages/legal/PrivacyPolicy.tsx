import { useGlobalCopy, safeContentLink } from '../../components/content/GlobalCopy';
import { LegalPage, LegalSection } from './LegalPage';

export function PrivacyPolicy() {
  const copy = useGlobalCopy('global-privacy');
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

        <ul className="list-disc space-y-1 pl-6">
          <li>{copy("f7")}</li>
          <li>{copy("f8")}</li>
          <li>{copy("f9")}</li>
          <li>{copy("f10")}</li>
          <li>{copy("f11")}</li>
          <li>{copy("f12")}</li>
        </ul>

        <p>{copy("f13")}</p>
      </LegalSection>

      <LegalSection title={copy("f14")}>
        <p>{copy("f15")}</p>

        <p>{copy("f16")}</p>
      </LegalSection>

      <LegalSection title={copy("f17")}>
        <ul className="list-disc space-y-1 pl-6">
          <li>{copy("f18")}</li>
          <li>{copy("f19")}</li>
          <li>{copy("f20")}</li>
          <li>{copy("f21")}</li>
          <li>{copy("f22")}</li>
          <li>{copy("f23")}</li>
          <li>{copy("f24")}</li>
        </ul>
      </LegalSection>

      <LegalSection title={copy("f25")}>
        <p>{copy("f26")}</p>

        <p>{copy("f27")}</p>

        <p>{copy("f28")}</p>
      </LegalSection>

      <LegalSection title={copy("f29")}>
        <p>{copy("f30")}</p>

        <ul className="list-disc space-y-2 pl-6">
          <li>{copy("f31")}</li>
          <li>{copy("f32")}</li>
          <li>{copy("f33")}</li>
          <li>{copy("f34")}</li>
          <li>{copy("f35")}</li>
          <li>{copy("f36")}</li>
          <li>{copy("f37")}</li>
        </ul>

        <p>{copy("f38")}</p>

        <p>{copy("f39")}</p>
      </LegalSection>

      <LegalSection title={copy("f40")}>
        <p>{copy("f41")}</p>

        <p>{copy("f42")}</p>

        <p>{copy("f43")}</p>
      </LegalSection>

      <LegalSection title={copy("f44")}>
        <p>{copy("f45")}</p>

        <p>{copy("f46")}</p>
      </LegalSection>

      <LegalSection title={copy("f47")}>
        <p>{copy("f48")}</p>

        <p>{copy("f49")}</p>
      </LegalSection>

      <LegalSection title={copy("f50")}>
        <p>{copy("f51")}</p>

        <p>{copy("f52")}</p>
      </LegalSection>

      <LegalSection title={copy("f53")}>
        <p>{copy("f54")}</p>

        <p>{copy("f55")}</p>
      </LegalSection>

      <LegalSection title={copy("f56")}>
        <p>{copy("f57")}</p>
      </LegalSection>

      <LegalSection title={copy("f58")}>
        <p>{copy("f59")}</p>
      </LegalSection>

      <LegalSection title={copy("f60")}>
        <p>{copy("f61")}</p>

        <p className="rounded-xl bg-[#F6F8F4] p-4">{copy("f62")}{' '}
          <a href={link("f63")} className="break-all font-semibold text-[#103E30] underline">{copy("f64")}</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
