import { profile, navLinks } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="shell flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <a
            href="#top"
            className="font-display text-base font-extrabold tracking-[0.02em] text-ink"
          >
            AYA<span className="text-gold">.</span> SCARLET
          </a>
          <p className="mt-1 text-[0.85rem] text-muted">
            © {year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.88rem] font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2.5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Visit Aya Benohoud's GitHub profile" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink/70 transition-colors hover:border-gold hover:text-gold-deep">
              <GithubIcon className="h-4 w-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Aya Benohoud's LinkedIn profile" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink/70 transition-colors hover:border-gold hover:text-gold-deep">
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email Aya Benohoud" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink/70 transition-colors hover:border-gold hover:text-gold-deep">
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
