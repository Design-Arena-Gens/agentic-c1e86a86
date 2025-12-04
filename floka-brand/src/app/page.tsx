const palette = [
  {
    name: "Tidal Teal",
    hex: "#0D7575",
    role: "Primary brand color for packaging and digital surfaces.",
  },
  {
    name: "Glacial Foam",
    hex: "#C1E2DA",
    role: "Secondary tone for spacious backgrounds and UI accents.",
  },
  {
    name: "Wild Fern",
    hex: "#25423B",
    role: "Grounding color for typography and product silhouettes.",
  },
  {
    name: "Sunset Ember",
    hex: "#F6684E",
    role: "Highlight color for call-to-actions and seasonal editions.",
  },
  {
    name: "River Stone",
    hex: "#E1D8CF",
    role: "Neutral balance used across lifestyle imagery frames.",
  },
];

const brandPillars = [
  {
    title: "Crafted for Momentum",
    body: "Durable double-wall construction and natural textures encourage daily carry, whether on the morning train or summit trail.",
  },
  {
    title: "Fluid, Conscious Design",
    body: "Minimal components, recycled steel, and easy-to-service lids prove that sustainability can feel refined and effortless.",
  },
  {
    title: "Hydration as Ritual",
    body: "Floka celebrates mindful water breaks with tactile finishes and curated color stories that echo river stones and alpine light.",
  },
];

const voiceGuidelines = [
  {
    title: "Grounded Optimism",
    examples: [
      "“Fill your day with movement, not disposable bottles.”",
      "“Your rhythm, our refill.”",
    ],
  },
  {
    title: "Artfully Technical",
    examples: [
      "“Triple-sealed stoppers keep brews bold for 12 hours straight.”",
      "“Thermoreactive glaze keeps fingerprints at bay.”",
    ],
  },
  {
    title: "Inclusive Adventure",
    examples: [
      "“From pour-over mornings to twilight trailheads, Floka carries your flow.”",
      "“Pack light, hydrate heavy.”",
    ],
  },
];

const typographyGuide = [
  {
    name: "Playfair Display",
    usage: "Hero headlines, packaging wordmark, editorial pull quotes.",
    props: "SemiBold & Bold, letterspacing -0.02em",
  },
  {
    name: "Manrope",
    usage: "Body copy, product specs, UI, long-form marketing.",
    props: "Medium & Regular, tracking +0.01em for legibility.",
  },
  {
    name: "Geist Mono",
    usage: "Optional technical readouts, SKU labeling, engraving.",
    props: "Uppercase with 14px minimum display.",
  },
];

const iconography = [
  { label: "HydroLock Lid", detail: "Leakproof seal with tactile grip." },
  { label: "ThermaCore", detail: "Keeps cold 24h / hot 12h." },
  { label: "Evercoat", detail: "Ceramic-infused scratchguard layer." },
  { label: "GripWeave", detail: "Soft-touch woven carry loop." },
];

function PrimaryLogo() {
  return (
    <svg
      viewBox="0 0 180 60"
      aria-labelledby="floka-primary-logo"
      role="img"
      className="w-full max-w-2xl drop-shadow-sm"
    >
      <title id="floka-primary-logo">Floka primary logo</title>
      <defs>
        <linearGradient id="flokaGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0D7575" />
          <stop offset="60%" stopColor="#0D7575" />
          <stop offset="100%" stopColor="#0F1F2A" />
        </linearGradient>
      </defs>
      <g>
        <path
          d="M34 6c15 0 28 12.1 28 27S49 60 34 60 6 47.9 6 33 19 6 34 6Z"
          fill="url(#flokaGradient)"
        />
        <path
          d="M45.6 20.5c-3.4-2.8-7.9-4.5-12.7-4.5-10.9 0-20 8.3-20 18.5 0 2.7.6 5.3 1.7 7.6 3.2-6.9 10.2-11.7 18.3-11.7 4.3 0 8.3 1.2 11.6 3.3 1.9-3.5 2-8.1 1.1-13.2Z"
          fill="#C1E2DA"
        />
        <path
          d="M52 33c0-4.5-1.3-8.3-3.5-11.6 1 6.4-.7 11.5-4.2 16.1-3.6 4.7-9.1 7.5-16.4 8.5 2.1.6 4.2.9 6.5.9 10.9 0 17.6-6.5 17.6-13.9Z"
          fill="#F6684E"
          opacity={0.8}
        />
      </g>
      <text
        x="90"
        y="42"
        fontFamily="'Playfair Display', 'Times New Roman', serif"
        fontSize="34"
        fontWeight={600}
        letterSpacing="4"
        fill="#0F1F2A"
      >
        FLOKA
      </text>
    </svg>
  );
}

function IconLogo() {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-labelledby="floka-icon-logo"
      className="h-28 w-28"
    >
      <title id="floka-icon-logo">Floka icon logo</title>
      <defs>
        <radialGradient id="flokaIcon" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C1E2DA" />
          <stop offset="100%" stopColor="#0D7575" />
        </radialGradient>
      </defs>
      <rect
        width="120"
        height="120"
        rx="32"
        ry="32"
        fill="url(#flokaIcon)"
      />
      <path
        d="M86 50c0 19-17 35-31 48-14-13-31-29-31-48a31 31 0 1 1 62 0Z"
        fill="rgba(241,104,78,0.2)"
      />
      <path
        d="M60 30c-16 0-29 12-29 27 0 10 6 19 14 27 3 3 7 6 11 9 4-3 8-6 11-9 8-8 14-17 14-27 0-15-13-27-29-27Zm0 44c-7 0-13-4-13-11s6-11 13-11 13 4 13 11-6 11-13 11Z"
        fill="#0F1F2A"
      />
    </svg>
  );
}

function WordmarkLogo() {
  return (
    <svg
      viewBox="0 0 360 100"
      aria-labelledby="floka-wordmark"
      role="img"
      className="w-full max-w-2xl"
    >
      <title id="floka-wordmark">Floka wordmark</title>
      <text
        x="0"
        y="68"
        fontFamily="'Playfair Display', 'Times New Roman', serif"
        fontSize="80"
        fontWeight={600}
        letterSpacing="18"
        fill="#0F1F2A"
      >
        FLOKA
      </text>
      <path
        d="M220 22c16 10 24 28 22 45-8-18-21-29-40-31l18-14Z"
        fill="#F6684E"
        opacity={0.4}
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden px-6 pb-20 pt-24 sm:px-12 lg:px-24">
        <div className="absolute inset-x-0 -top-24 h-64 bg-gradient-to-b from-[#0D7575]/20 to-transparent blur-3xl" />
        <div className="brand-grid mx-auto max-w-6xl items-start lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex flex-col gap-7">
            <span className="inline-flex w-max items-center gap-2 rounded-full bg-[#0D7575] px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-white">
              Floka Brand System
            </span>
            <h1 className="text-4xl font-semibold text-[var(--color-floka-forest)] sm:text-5xl lg:text-6xl">
              Hydration for the Fluidly Bold.
            </h1>
            <p className="text-lg leading-relaxed text-[var(--color-floka-ink)]/80 sm:text-xl">
              Floka crafts tumblers and flasks that move with modern rituals —
              modular lids, tactile finishes, and artisan palettes engineered to
              keep drinks at the perfect temperature while looking at home in
              alpine dawns and studio work sessions alike.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#assets"
                className="inline-flex items-center rounded-full bg-[var(--color-floka-secondary)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-floka-secondary)]/30 transition hover:translate-y-0.5 hover:bg-[#e05d46]"
              >
                Explore Brand Assets
              </a>
              <a
                href="#guidelines"
                className="inline-flex items-center rounded-full border border-[var(--color-floka-ink)]/15 px-5 py-3 text-sm font-semibold text-[var(--color-floka-forest)] transition hover:border-[var(--color-floka-ink)]/40 hover:bg-[var(--color-floka-stone)]/40"
              >
                Voice & Positioning
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_30px_80px_-40px_rgba(13,117,117,0.4)] ring-1 ring-[#0D7575]/10 backdrop-blur">
            <div className="absolute -left-16 top-6 h-24 w-24 rounded-full bg-[var(--color-floka-foam)] blur-3xl" />
            <div className="absolute -right-20 bottom-4 h-32 w-32 rounded-full bg-[var(--color-floka-secondary)]/40 blur-3xl" />
            <div className="relative flex flex-col gap-4">
              <p className="text-sm uppercase tracking-[0.5em] text-[var(--color-floka-forest)]/70">
                Brand Snapshot
              </p>
              <div className="grid gap-5 text-sm text-[var(--color-floka-ink)]/80">
                <div>
                  <p className="font-semibold text-[var(--color-floka-forest)]">
                    Essence
                  </p>
                  <p>Nomadic artistry meets resilient hydration.</p>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <p className="font-semibold text-[var(--color-floka-forest)]">
                      Audience
                    </p>
                    <p>Design-forward explorers, remote creatives, mindful commuters.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-floka-forest)]">
                      Tagline
                    </p>
                    <p>“Keep the Flow Moving.”</p>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-floka-forest)]">
                    Product Pillar
                  </p>
                  <p>Modular hydration vessels built for climate-positive lifestyles.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-4xl rounded-[32px] border border-[var(--color-floka-stone)] bg-white p-6 shadow-[0_40px_100px_-60px_rgba(27,42,52,0.45)] ring-1 ring-[#0D7575]/5">
          <PrimaryLogo />
        </div>
      </section>

      <section
        id="assets"
        className="relative border-y border-[var(--color-floka-stone)] bg-white/70 px-6 py-20 sm:px-12 lg:px-24"
      >
        <div className="brand-grid mx-auto max-w-6xl lg:grid-cols-3">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
              Logo System
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-floka-ink)]/75">
              Maintain minimum clear space equal to the “O” counter-width from
              the wordmark. Icon usage recommended for 24px–64px digital sizes
              or circle badges. Apply the gradient mark only on light or muted
              backgrounds to preserve depth.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-[var(--color-floka-foam)] px-4 py-2 text-[var(--color-floka-forest)]">
                Centered gradient icon
              </span>
              <span className="rounded-full border border-[var(--color-floka-stone)] px-4 py-2 text-[var(--color-floka-forest)]/70">
                Serif wordmark
              </span>
            </div>
          </div>
            <div className="col-span-2 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[var(--color-floka-stone)] bg-white p-6 shadow-sm">
                <IconLogo />
                <p className="mt-4 text-sm text-[var(--color-floka-ink)]/70">
                  Icon mark: use on hardware engraving, app icons, micro badges.
                </p>
                <a
                  href="/floka-icon-logo.svg"
                  download
                  className="mt-4 inline-flex items-center rounded-full border border-[var(--color-floka-forest)]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-floka-forest)] transition hover:bg-[var(--color-floka-foam)]"
                >
                  SVG Download
                </a>
              </div>
              <div className="rounded-3xl border border-[var(--color-floka-stone)] bg-white p-6 shadow-sm">
                <WordmarkLogo />
                <p className="mt-4 text-sm text-[var(--color-floka-ink)]/70">
                  Wordmark: 24px minimum height in digital, 11mm for packaging.
                </p>
                <a
                  href="/floka-wordmark.svg"
                  download
                  className="mt-4 inline-flex items-center rounded-full border border-[var(--color-floka-forest)]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-floka-forest)] transition hover:bg-[var(--color-floka-foam)]"
                >
                  SVG Download
                </a>
              </div>
            </div>
          </div>
      </section>

      <section className="px-6 py-20 sm:px-12 lg:px-24">
        <div className="brand-grid mx-auto max-w-6xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
                Chromatic Language
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-floka-ink)]/75">
                A palette inspired by mineral springs and ember-lit campsites.
                Always prioritize high contrast between type and background.
                Accent color should not exceed 20% coverage within a single
                composition.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {palette.map((color) => (
                <div
                  key={color.name}
                  className="flex flex-col justify-between rounded-3xl border border-[var(--color-floka-stone)] bg-white p-5 shadow-sm"
                >
                  <div
                    className="h-24 rounded-2xl"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden
                  />
                  <div className="mt-4 space-y-1 text-sm text-[var(--color-floka-ink)]/80">
                    <p className="font-semibold text-[var(--color-floka-forest)]">
                      {color.name}
                    </p>
                    <p>{color.hex}</p>
                    <p>{color.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-[32px] border border-[var(--color-floka-stone)] bg-white p-8 shadow-[0_30px_80px_-50px_rgba(13,117,117,0.5)]">
            <h3 className="text-xl font-semibold text-[var(--color-floka-forest)]">
              Gradient & Texture
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-floka-ink)]/75">
              Use aqua gradients from Tidal Teal to Wild Fern for depth on hero
              sections. The ember accent should be applied as a soft glow or
              gradient overlay rather than a solid block to echo radiant warmth.
            </p>
            <div className="texture-card h-48 rounded-[28px] border border-white/40" />
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-[var(--color-floka-secondary)]/60 backdrop-blur" />
                <p className="text-[var(--color-floka-ink)]/75">
                  Apply blurred accent glows behind product renders.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full border border-dashed border-[var(--color-floka-forest)]/30" />
                <p className="text-[var(--color-floka-ink)]/75">
                  Use dashed rings to highlight modular system components.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="guidelines"
        className="bg-[var(--color-floka-foam)]/40 px-6 py-20 sm:px-12 lg:px-24"
      >
        <div className="brand-grid mx-auto max-w-6xl lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
              Brand Pillars
            </h2>
            <div className="grid gap-5">
              {brandPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[26px] border border-[var(--color-floka-stone)] bg-white/80 p-6 shadow-sm backdrop-blur"
                >
                  <h3 className="text-xl font-semibold text-[var(--color-floka-forest)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-floka-ink)]/75">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-[32px] border border-[var(--color-floka-stone)] bg-white/80 p-8 shadow-lg shadow-[var(--color-floka-secondary)]/10 backdrop-blur">
            <h3 className="text-xl font-semibold text-[var(--color-floka-forest)]">
              Verbal Identity
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-floka-ink)]/75">
              Maintain conversational confidence balanced with craftsmanship.
              Combine sensory adjectives with precise performance data.
            </p>
            <div className="space-y-5">
              {voiceGuidelines.map((voice) => (
                <div key={voice.title} className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-floka-forest)]/70">
                    {voice.title}
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--color-floka-ink)]/75">
                    {voice.examples.map((line) => (
                      <li key={line}>&ldquo;{line}&rdquo;</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-12 lg:px-24">
        <div className="brand-grid mx-auto max-w-6xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
              Typography & Usage
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-floka-ink)]/75">
              Scale Playfair Display through hero statements and packaging. Use
              Manrope for all digital screens and supporting copy. Geist Mono is
              reserved for technical specs, engravings, and modular part labels.
            </p>
            <div className="rounded-[30px] border border-[var(--color-floka-stone)] bg-white p-8 shadow-md">
              <p className="font-[var(--font-display)] text-4xl tracking-[0.25em] text-[var(--color-floka-forest)]">
                FLOKA / KEEP THE FLOW MOVING
              </p>
              <p className="mt-4 text-sm text-[var(--color-floka-ink)]/70">
                Headline lockup example with uppercase treatment.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {typographyGuide.map((type) => (
              <div
                key={type.name}
                className="rounded-[28px] border border-[var(--color-floka-stone)] bg-white p-6 shadow-sm"
              >
                <p className="text-xl font-semibold text-[var(--color-floka-forest)]">
                  {type.name}
                </p>
                <p className="mt-2 text-sm text-[var(--color-floka-ink)]/70">
                  {type.usage}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-[var(--color-floka-forest)]/60">
                  {type.props}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-12 lg:px-24">
        <div className="brand-grid mx-auto max-w-6xl lg:grid-cols-2">
          <div className="space-y-6 rounded-[32px] border border-[var(--color-floka-stone)] bg-white p-8 shadow-[0_40px_100px_-60px_rgba(27,42,52,0.35)]">
            <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
              Product Design Notes
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-floka-ink)]/75">
              Every Floka vessel features magnetic modularity. Maintain logo
              engravings at 24mm width centered on the base. Accent straps should
              match palette with 70% opacity weave textures to capture light.
            </p>
            <div className="grid gap-4 text-sm text-[var(--color-floka-ink)]/80">
              <div className="rounded-2xl border border-dashed border-[var(--color-floka-foam)] bg-[var(--color-floka-foam)]/50 p-4">
                <p className="font-semibold text-[var(--color-floka-forest)]">
                  Tumbler
                </p>
                <p>16oz & 20oz with interchangeable sip lid & brew infuser.</p>
              </div>
              <div className="rounded-2xl border border-dashed border-[var(--color-floka-stone)] bg-[var(--color-floka-stone)]/60 p-4">
                <p className="font-semibold text-[var(--color-floka-forest)]">
                  Flask
                </p>
                <p>24oz & 32oz with dual-pour top and vacuum sealed core.</p>
              </div>
            </div>
          </div>
          <div className="space-y-6 rounded-[32px] border border-[var(--color-floka-stone)] bg-[var(--color-floka-foam)]/40 p-8 shadow-inner">
            <h3 className="text-xl font-semibold text-[var(--color-floka-forest)]">
              Iconography
            </h3>
            <p className="text-sm text-[var(--color-floka-ink)]/75">
              Use line icons at 2px stroke with rounded caps. Maintain consistent
              24px bounding boxes and 4px corner radii.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {iconography.map((icon) => (
                <div
                  key={icon.label}
                  className="flex flex-col gap-2 rounded-2xl border border-[var(--color-floka-foam)] bg-white/80 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-floka-foam)] text-sm font-semibold text-[var(--color-floka-forest)]">
                    {icon.label
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </div>
                  <p className="text-sm font-semibold text-[var(--color-floka-forest)]">
                    {icon.label}
                  </p>
                  <p className="text-xs text-[var(--color-floka-ink)]/70">
                    {icon.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:px-12 lg:px-24">
        <div className="absolute inset-x-8 bottom-0 h-64 rounded-[50px] bg-gradient-to-t from-[#0D7575]/30 to-transparent blur-3xl" />
        <div className="brand-grid relative mx-auto max-w-6xl rounded-[40px] border border-[var(--color-floka-stone)] bg-white/70 p-10 shadow-[0_40px_120px_-60px_rgba(13,117,117,0.35)] backdrop-blur">
          <h2 className="text-3xl font-semibold text-[var(--color-floka-forest)]">
            Activation & Launch Kit
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-3 text-sm text-[var(--color-floka-ink)]/75">
              <li>
                • Lifestyle photography: misty alpine morning, urban commute,
                studio desk flatlay.
              </li>
              <li>
                • Motion direction: slow pour shots (60fps), macro condensation
                detail, looped 360° product spin.
              </li>
              <li>
                • Sound design keywords: running stream, ceramic tap, distant
                campfire.
              </li>
            </ul>
            <div className="space-y-4 rounded-[28px] border border-[var(--color-floka-stone)] bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-floka-forest)]/60">
                Deliverables Checklist
              </p>
              <ul className="space-y-2 text-sm text-[var(--color-floka-ink)]/75">
                <li>• Master logo pack (SVG, PNG, monochrome)</li>
                <li>• Pattern textures (PNG, 2000px square)</li>
                <li>• Print-ready packaging dielines (AI/PDF)</li>
                <li>• Social templates (story + carousel)</li>
              </ul>
              <a
                href="/floka-primary-logo.svg"
                download
                className="inline-flex w-max items-center rounded-full bg-[var(--color-floka-forest)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1e5147]"
              >
                Download Primary Logo (SVG)
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-16 sm:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[28px] border border-[var(--color-floka-stone)] bg-white/80 p-8 text-sm text-[var(--color-floka-ink)]/70 backdrop-blur">
          <p>
            © {new Date().getFullYear()} Floka. Crafted by an autonomous brand
            system for sustainable hydration.
          </p>
          <p>
            For packaging, maintain 3mm bleed and print spot colors: Pantone
            7716 C for Tidal Teal, 7416 C for Sunset Ember.
          </p>
        </div>
      </footer>
    </main>
  );
}
