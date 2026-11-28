import { footerColumns, siteConfig } from "@/data/mockData";
import { Logo, SocialLinks } from "./ui";

/** Dark-toned C21 seal (stand-in for the footer's large seal graphic, md+ only). */
function Seal() {
  return (
    <svg viewBox="0 0 300 300" className="hidden h-[300px] w-[300px] md:block" aria-hidden>
      <defs>
        <path id="seal-ring" d="M150 150m-112 0a112 112 0 1 1 224 0a112 112 0 1 1-224 0" />
      </defs>
      <circle cx="150" cy="150" r="146" fill="none" stroke="#252526" strokeWidth="2" />
      <circle cx="150" cy="150" r="132" fill="none" stroke="#252526" strokeWidth="1" />
      <circle cx="150" cy="150" r="92" fill="#1A191A" stroke="#252526" strokeWidth="1" />
      <text fontSize="17" letterSpacing="6" fill="#414042" className="font-barlow" fontWeight="700">
        <textPath href="#seal-ring">CENTURY 21 • REAL ESTATE • ALBANIA •</textPath>
      </text>
      <text x="150" y="176" textAnchor="middle" fontSize="88" fontWeight="900" fill="#414042" className="font-barlow">
        C21
      </text>
    </svg>
  );
}

/** §2.13 — footer.png strip (50px) + #141415 footer + bottom bar (#000 desktop / #252526 mobile). */
export function Footer() {
  return (
    <>
      <div className="footer-strip h-[50px]" aria-hidden />
      <footer className="bg-surface-footer">
        <div className="container flex flex-col gap-12 py-16 md:flex-row md:gap-16 md:py-[112px] xl:gap-48">
          <div className="flex flex-col gap-14 md:flex-1">
            <Logo large />
            <Seal />
          </div>
          <div className="md:flex-1">
            <h2 className="hidden pb-12 font-barlow font-black text-white md:block">
              Gati për të ecur përpara drejt ëndrrës tuaj?
            </h2>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-5 md:flex md:justify-between md:gap-6">
              {footerColumns.map((col, i) => (
                <ul key={i} className="flex flex-col gap-2">
                  {col.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="font-oakes text-[16px] leading-[18px] text-white transition-colors hover:text-gold-64"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </nav>
          </div>
        </div>
      </footer>
      <div className="bg-grey-15 md:bg-black">
        <div className="container flex flex-col items-start gap-4 py-6 md:h-[70px] md:flex-row md:items-center md:justify-between md:py-0">
          <p className="font-oakes text-[13px] leading-[15px] text-white">
            Powered by <strong className="font-bold">{siteConfig.crm}</strong>
          </p>
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
