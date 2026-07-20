import Image from "next/image";
import { hero, profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, MailIcon, ArrowIcon, StarIcon } from "./icons";
import { TechGlyph } from "./tech";
import { ProfileImage } from "./ProfileImage";
import { publicAssetExists } from "@/lib/publicAsset";
// One single decoration asset is used for BOTH sides (right one is mirrored)
// so the two branches are perfectly symmetrical.
import decoration from "@/public/assets/hero-decoration-left.png";

export function Hero() {
  const hasPhoto = publicAssetExists(profile.photo);
  const avatarFallback = (
    <span className="absolute inset-0 grid place-items-center font-display text-2xl font-bold text-gold-deep">
      AB
    </span>
  );
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-canvas grain pt-[104px] pb-[48px] lg:pt-[116px] lg:pb-[56px]"
    >
      {/* Soft golden glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-28 h-[440px] w-[760px] max-w-[92vw] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,216,136,0.38), rgba(245,216,136,0))",
        }}
      />

      {/* Symmetrical decorations bounded to a 1440px frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1440px] -translate-x-1/2 md:block"
      >
        <Decoration side="left" priority />
        <Decoration side="right" />
      </div>

      <div className="shell relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Avatar */}
          <div className="hero-rise" style={{ animationDelay: "40ms" }}>
            <div className="relative">
              <div className="relative h-[96px] w-[96px] overflow-hidden rounded-full border border-line bg-gradient-to-br from-gold-wash to-surface shadow-soft ring-4 ring-surface sm:h-[108px] sm:w-[108px] md:h-[108px] md:w-[108px] lg:h-[108px] lg:w-[108px]">
                {hasPhoto ? (
                  <ProfileImage
                    src={profile.photo}
                    alt="Aya Benohoud"
                    sizes="(min-width: 1024px) 108px, (min-width: 768px) 108px, 96px"
                    priority
                    fallback={avatarFallback}
                  />
                ) : (
                  avatarFallback
                )}
              </div>
              <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-base shadow-sm">
                👩‍💻
              </span>
            </div>
          </div>

          {/* Social icons */}
          <div
            className="hero-rise mt-5 flex items-center gap-3"
            style={{ animationDelay: "100ms" }}
          >
            <SocialLink
              href={profile.github}
              label="Visit Aya Benohoud's GitHub profile"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </SocialLink>
            <SocialLink
              href={profile.linkedin}
              label="Visit Aya Benohoud's LinkedIn profile"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email Aya Benohoud">
              <MailIcon className="h-[18px] w-[18px]" />
            </SocialLink>
          </div>

          {/* Stars + kicker */}
          <div
            className="hero-rise mt-6 flex flex-col items-center gap-2"
            style={{ animationDelay: "160ms" }}
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </div>
            <span className="text-sm font-medium italic text-muted">
              {hero.kicker}
            </span>
          </div>

          {/* Headline — exactly two lines on desktop */}
          <h1
            className="hero-rise mt-5 max-w-[15ch] font-display text-[clamp(2.5rem,5.4vw,4.4rem)] font-bold leading-[0.99] tracking-[-0.03em] text-ink sm:max-w-none"
            style={{ animationDelay: "220ms" }}
          >
            <span className="sm:whitespace-nowrap">
              {hero.headlineLead}{" "}
              <span className="relative whitespace-nowrap text-gold-deep">
                {hero.headlineHighlight}
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-gold"
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 8C60 3 130 2 180 4c40 1.6 80 2.4 118 5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
            <br className="hidden sm:block" />{" "}
            {hero.headlineTail}
          </h1>

          {/* Paragraph */}
          <p
            className="hero-rise mt-6 max-w-2xl text-[1.075rem] leading-relaxed text-muted"
            style={{ animationDelay: "280ms" }}
          >
            {hero.paragraph}
          </p>

          {/* Tech logos row */}
          <div
            className="hero-rise mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-muted"
            style={{ animationDelay: "340ms" }}
          >
            {hero.technologies.map((tech) => (
              <span
                key={tech}
                className="group inline-flex items-center gap-2.5 text-[0.95rem] font-medium transition-colors hover:text-ink"
              >
                <TechGlyph
                  name={tech}
                  className="h-5 w-5 text-ink/70 transition-colors group-hover:text-gold-deep"
                />
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="hero-rise mt-9 flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={hero.primaryCta.href}
              className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-ink px-7 text-[1rem] font-semibold text-canvas shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
            >
              {hero.primaryCta.label}
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-[52px] items-center gap-2 rounded-full border border-line bg-surface px-7 text-[1rem] font-semibold text-ink transition-colors duration-200 hover:border-gold hover:bg-gold-wash"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink/75 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold-deep"
    >
      {children}
    </a>
  );
}

function Decoration({
  side,
  priority = false,
}: {
  side: "left" | "right";
  priority?: boolean;
}) {
  // Nested wrappers keep transforms independent:
  //  - outer: vertical centering via flex (no transform)
  //  - middle: slow float (animated translateY), identical on both sides
  //  - inner: scaleX(-1) mirror on the right only
  return (
    <div
      className={`absolute inset-y-0 flex items-center ${
        side === "left" ? "left-[-72px]" : "right-[-72px]"
      }`}
    >
      <div className="float-slow">
        <div className={side === "right" ? "-scale-x-100" : ""}>
          <Image
            src={decoration}
            alt=""
            priority={priority}
            sizes="(min-width: 1280px) 320px, 280px"
            className="h-auto w-[300px] opacity-50 xl:w-[320px]"
          />
        </div>
      </div>
    </div>
  );
}
