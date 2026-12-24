const logos = [
  { src: "/images/logos/overclock-logo.svg", alt: "Overclock", className: "light:invert" },
  { src: "/images/logos/alt5-logo.png", alt: "Alt5 Sigma", className: "light:invert light:hue-rotate-180" },
  { src: "/images/logos/figment-logo.svg", alt: "Figment", className: "" },
  { src: "/images/logos/akash-logo.svg", alt: "Akash", className: "" },
  { src: "/images/logos/aragon-logo.svg", alt: "Aragon", className: "light:invert" },
  {
    src: "/images/logos/pet-assure-logo.jpg",
    alt: "Pet Assure",
    className: "h-8! grayscale invert mix-blend-screen light:invert-0 light:mix-blend-multiply",
  },
  {
    src: "/images/logos/ownify-logo.jpg",
    alt: "Ownify",
    className: "h-10! grayscale invert mix-blend-screen light:invert-0 light:mix-blend-multiply",
  },
  {
    src: "/images/logos/the-ready-logo.jpg",
    alt: "The Ready",
    className:
      "w-24! object-cover grayscale contrast-200 mix-blend-screen light:invert light:mix-blend-multiply",
  },
  { src: "/images/logos/synergy-logo.svg", alt: "Synergy", className: "h-8! brightness-0 invert light:invert-0" },
]

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-6"
    >
      {logos.map((logo) => (
        <li key={logo.alt} className="shrink-0">
          <img
            src={logo.src || "/placeholder.svg"}
            alt={hidden ? "" : logo.alt}
            className={`h-6 w-auto opacity-60 transition-opacity duration-300 hover:opacity-100 ${logo.className}`}
          />
        </li>
      ))}
    </ul>
  )
}

export function LogoMarquee() {
  return (
    <div className="logo-marquee group relative w-0 min-w-full overflow-hidden">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        <LogoRow />
        <div className="contents motion-reduce:hidden">
          <LogoRow hidden />
        </div>
      </div>
    </div>
  )
}
