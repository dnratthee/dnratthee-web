import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";

const email = "info@dnratthee.me";
const mailNote = encodeURIComponent("Mail from DNRatthee Website");
const mailto = `mailto:${email}?subject=${mailNote}&body=${mailNote}`;
const github = "https://github.com/dnratthee";

// The site first went up in 2024. The end year is filled in at build time.
const firstYear = 2024;
const thisYear = new Date().getFullYear();
const copyrightYears =
  thisYear > firstYear ? `${firstYear}–${thisYear}` : `${firstYear}`;

// Ordered from what a visitor sees down to how it all gets shipped.
const stack = [
  {
    layer: "In the browser",
    tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React"],
  },
  { layer: "On the server", tools: ["Node.js", "PHP", "Python"] },
  { layer: "In the database", tools: ["PostgreSQL", "Microsoft SQL Server"] },
  { layer: "In deployment", tools: ["Docker", "CI/CD"] },
];

const sections = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function GitHubMark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 98 96"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="masthead">
        <nav className="wrap masthead__bar" aria-label="Main">
          <Link className="wordmark" href="/">
            DNRatthee
          </Link>
          <ul className="masthead__links">
            {sections.map((s) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* Home */}
        <section id="home" className="hero">
          <div className="wrap">
            <div className="hero__frame">
              <div className="hero__stage">
                <p className="hero__hello">Hello, I&apos;m</p>
                <Image
                  className="hero__portrait"
                  src="/images/DNR-portrait.webp"
                  alt="Ratthee smiling, in a cream shirt"
                  width={687}
                  height={916}
                  priority
                  unoptimized
                />
                <h1 className="hero__name">
                  <span>Ratthee</span> <span>Jarathbenjawong</span>
                </h1>
                <p className="hero__role">Full stack developer</p>
                <div className="hero__actions">
                  <a className="button" href={mailto}>
                    Email me
                  </a>
                  <a className="iconlink" href={github}>
                    <GitHubMark />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="about">
          <div className="wrap rail">
            <h2>About</h2>
            <p className="about__bio">
              I&apos;m a web developer with experience building web
              applications, on both the front end and the back end. I enjoy
              learning new technology, and I&apos;m always working to improve
              my skills.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="skills">
          <div className="wrap rail skills__head">
            <h2>Skills</h2>
            <p className="skills__note">
              The stack I work with, from what you see on screen down to how
              it ships.
            </p>
          </div>
          <ol className="stack">
            {stack.map(({ layer, tools }) => (
              <li key={layer} className="stack__layer">
                <div className="wrap rail">
                  <h3>{layer}</h3>
                  <ul className="stack__tools">
                    {tools.map((tool) => (
                      <Fragment key={tool}>
                        <li>{tool}</li>{" "}
                      </Fragment>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="contact">
          <div className="wrap rail">
            <h2>Contact</h2>
            <div className="contact__ways">
              <a className="contact__email" href={mailto}>
                {email}
              </a>
              <a className="iconlink" href={github}>
                <GitHubMark />
                github.com/dnratthee
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__bar">
            <Link className="wordmark" href="/">
              DNRatthee
            </Link>
            <ul className="footer__links">
              {sections.map((s) => (
                <li key={s.href}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
            <p className="footer__fine">
              <span>&copy; {copyrightYears} DNRatthee</span>
              <a
                href="https://www.flaticon.com/free-icons/letter-d"
                title="letter d icons"
              >
                Letter d icons created by yukyik - Flaticon
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
