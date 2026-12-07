interface HeroProps {
  t: (key: string) => string;
}

export function Hero({ t }: HeroProps) {
  return (
    <header className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-6 items-center pt-9">
      <div className="rise">
        <div className="font-head text-xs font-bold tracking-[0.14em] uppercase text-[var(--lantern)]">
          第17课 · Lesson 17 · HSK 2–3–4
        </div>
        <h1 className="font-cn font-black text-[clamp(2.4rem,9vw,4.4rem)] leading-[1.1] my-2 text-[var(--fg)]">
          又好吃<span className="text-[var(--lantern)]">又</span>便宜
        </h1>
        <div className="font-head text-[var(--muted)] text-base">
          yòu hǎochī yòu piányi · <span>{t('sub')}</span>
        </div>
        <p className="text-[var(--muted)] max-w-[60ch] mt-2">{t('intro')}</p>
      </div>

      <svg
        className="w-full max-w-[200px] md:max-w-[280px] justify-self-center order-first md:order-none"
        viewBox="0 0 280 260"
        role="img"
        aria-label="Bowl of noodles with steam and two swaying lanterns"
      >
        <g className="lantern" style={{ transformOrigin: '50px 0' }}>
          <line x1="50" y1="0" x2="50" y2="26" stroke="var(--muted)" strokeWidth="2" />
          <ellipse cx="50" cy="48" rx="22" ry="24" fill="var(--lantern)" />
          <rect x="40" y="24" width="20" height="5" fill="var(--gold)" />
          <rect x="40" y="68" width="20" height="5" fill="var(--gold)" />
        </g>
        <g className="lantern l2" style={{ transformOrigin: '230px 0' }}>
          <line x1="230" y1="0" x2="230" y2="18" stroke="var(--muted)" strokeWidth="2" />
          <ellipse cx="230" cy="38" rx="18" ry="20" fill="var(--lantern)" />
          <rect x="222" y="16" width="16" height="4" fill="var(--gold)" />
          <rect x="222" y="56" width="16" height="4" fill="var(--gold)" />
        </g>
        <path className="steam" d="M110 120 q-12 -18 0 -36 q12 -18 0 -36" />
        <path className="steam s2" d="M140 120 q-12 -18 0 -36 q12 -18 0 -36" />
        <path className="steam s3" d="M170 120 q-12 -18 0 -36 q12 -18 0 -36" />
        <path d="M60 140 h160 a80 80 0 0 1 -160 0z" fill="var(--surface)" stroke="var(--fg)" strokeWidth="4" />
        <path d="M70 140 q70 26 140 0" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
        <path d="M85 146 q55 18 110 0" fill="none" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="170" cy="144" r="9" fill="var(--jade)" />
        <rect x="95" y="228" width="90" height="10" rx="5" fill="var(--fg)" />
        <line x1="200" y1="96" x2="246" y2="152" stroke="var(--lantern)" strokeWidth="5" strokeLinecap="round" />
        <line x1="214" y1="90" x2="256" y2="142" stroke="var(--lantern)" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </header>
  );
}
