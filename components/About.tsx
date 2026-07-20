import { profile, aboutParagraphs, aboutQualities } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ProfileImage } from "./ProfileImage";
import { publicAssetExists } from "@/lib/publicAsset";

export function About() {
  const hasPhoto = publicAssetExists(profile.photo);
  const portraitFallback = (
    <>
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="relative grid h-full place-items-center">
        <span className="font-display text-7xl font-bold text-gold-deep/50">
          AB
        </span>
      </div>
    </>
  );
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-line bg-gradient-to-b from-canvas to-gold-wash/30 py-20 sm:py-28"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.82fr_1fr] lg:gap-20">
        {/* Portrait placeholder */}
        <Reveal>
          <div className="relative mx-auto max-w-md lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-line bg-gradient-to-br from-gold-wash via-surface to-canvas shadow-soft">
              {hasPhoto ? (
                <ProfileImage
                  src={profile.photo}
                  alt="Aya Benohoud"
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, 90vw"
                  objectPosition="center 25%"
                  fallback={portraitFallback}
                />
              ) : (
                portraitFallback
              )}
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-line bg-surface px-6 py-3.5 shadow-card">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-muted">
                Based in
              </p>
              <p className="font-display text-[1.05rem] font-bold text-ink">
                Marrakech, Morocco
              </p>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold" aria-hidden />
            About Me
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.05rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            Hi, I&apos;m {profile.alias}
          </h2>

          <div className="mt-6 space-y-5 text-[1.075rem] leading-relaxed text-muted">
            {aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
            {aboutQualities.map((quality) => (
              <li
                key={quality}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface px-5 py-3.5 text-[1rem] font-semibold text-ink shadow-sm"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-surface">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m5 12 5 5L20 6" />
                  </svg>
                </span>
                {quality}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
