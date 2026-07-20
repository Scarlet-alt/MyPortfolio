import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon, ArrowIcon } from "./icons";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
    external: false,
    ariaLabel: "Email Aya Benohoud",
  },
  {
    label: "GitHub",
    value: "View my repositories",
    href: profile.github,
    Icon: GithubIcon,
    external: true,
    ariaLabel: "Visit Aya Benohoud's GitHub profile",
  },
  {
    label: "LinkedIn",
    value: "Let's connect",
    href: profile.linkedin,
    Icon: LinkedinIcon,
    external: true,
    ariaLabel: "Visit Aya Benohoud's LinkedIn profile",
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-line bg-ink px-6 py-16 shadow-soft sm:px-14 sm:py-20">
            {/* Golden atmosphere */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(224,165,38,0.6), transparent)",
              }}
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                <span className="h-px w-6 bg-gold-soft" aria-hidden />
                Contact
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.02em] text-canvas">
                Let&apos;s build something together
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[1.075rem] leading-relaxed text-canvas/70">
                I&apos;m always open to internships, collaborations and interesting
                problems to solve. Reach out through any of the channels below.
              </p>

              <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
                {channels.map(({ label, value, href, Icon, external, ariaLabel }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={ariaLabel}
                    className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/[0.07]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-canvas/50">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.98rem] font-semibold text-canvas">
                        {value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <a
                href="/documents/Aya-Benohoud-CV.pdf"
                download="Aya-Benohoud-CV.pdf"
                className="group mt-10 inline-flex h-[54px] items-center gap-2 rounded-full bg-gold px-8 text-[1rem] font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
