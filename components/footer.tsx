import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { cta, login, sections, socials, supportChat } from "./navigation";

const heading =
  "mb-4 border-b border-divider-inverse/20 pb-3 text-sm font-semibold uppercase text-on-inverse-strong";
const link =
  "inline-flex min-h-8 items-center gap-2 rounded-sm hover:text-on-inverse-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-inverse-strong motion-safe:transition-colors";

export async function Footer() {
  "use cache";
  cacheLife("days");

  const year = new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    timeZone: "America/Fortaleza",
  }).format(new Date());

  return (
    <footer className="relative isolate mx-3 overflow-hidden rounded-t-3xl bg-inverse px-5 py-8 text-sm text-on-inverse sm:mx-4 sm:px-8 lg:px-[5vw] lg:pt-12">
      <div className="grid grid-cols-2 items-start gap-x-5 gap-y-8 sm:gap-10 md:grid-cols-3 lg:grid-cols-4">
        <div className="col-span-full lg:col-span-1">
          <Link href="/" className={link}>
            <Image
              src="/logo.svg"
              alt="Alpha Sistemas"
              width={128}
              height={44}
              className="filter-[grayscale(1)_brightness(0.7)_contrast(5)_invert(1)]"
            />
          </Link>
          <p className="mt-4 max-w-52 text-base/6 text-balance">
            Onde a tecnologia impulsiona a sua empresa.
          </p>
        </div>
        <nav aria-labelledby="footer-navigation">
          <h2 id="footer-navigation" className={heading}>
            Navegação
          </h2>
          <ul>
            {[...sections, login, cta].map(({ name, href }) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-socials">
          <h2 id="footer-socials" className={heading}>
            Redes sociais
          </h2>
          <ul>
            {socials.map(({ name, href, icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0"
                  >
                    <use href={`${icon}#glyph`} />
                  </svg>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <section
          className="col-span-full md:col-span-1"
          aria-labelledby="footer-support"
        >
          <h2 id="footer-support" className={heading}>
            Suporte
          </h2>
          <ul>
            <li>
              <a href="tel:+558533119292" className={link}>
                <span className="w-13">Ligação</span>{" "}
                <span className="tabular-nums">(85) 3311-9292</span>
              </a>
            </li>
            <li>
              <a
                href={supportChat}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                <span className="w-13">Chat</span>{" "}
                <span className="tabular-nums">(85) 3311-9290</span>
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div className="mt-10 grid gap-4 border-t border-divider-inverse/20 pt-5 text-sm/6 text-on-inverse-muted md:grid-cols-2 md:gap-10">
        <div>
          <p className="text-on-inverse">
            Alpha Sistemas Desenvolvimento e Consultoria de Software Ltda
          </p>
          <p>CNPJ 34.106.688/0001-00</p>
        </div>
        <div className="md:text-end">
          <address className="not-italic">
            R. Q, 295 - Parque Dois Irmãos, Fortaleza - CE, 60745-670
          </address>
          <p>© 1994–{year} Alpha Sistemas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
