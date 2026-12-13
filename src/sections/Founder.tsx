export function Founder() {
  return (
    <section aria-labelledby="founder-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid items-center gap-8 rounded-3xl bg-[#103E30] p-6 text-white sm:p-10 md:grid-cols-[240px_1fr] lg:gap-14 lg:p-14">
        <figure className="mx-auto w-full max-w-[240px]">
          <img src="/pragyesh-kumar-behera.webp" alt="AI-generated portrait of Pragyesh Kumar Behera" width={900} height={1035} loading="lazy" decoding="async" className="w-full rounded-2xl object-cover" />
        </figure>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8F47C]">The person behind Paisaro</p>
          <h2 id="founder-heading" className="mt-3 font-display text-3xl font-bold sm:text-4xl">Pragyesh Kumar Behera</h2>
          <p className="mt-2 font-semibold text-[#B8F47C]">Founder &amp; Developer, Paisaro</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-[#E4EFEA]">Pragyesh Kumar Behera founded Paisaro to make everyday money management simpler and more accessible for people in India. As founder and developer, he is building the product around easy expense tracking and privacy-conscious financial management.</p>
          <a href="/founder/" className="mt-6 inline-flex rounded-xl bg-[#B8F47C] px-5 py-3 font-semibold text-[#103E30] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Meet the founder →</a>
        </div>
      </div>
    </section>
  );
}
