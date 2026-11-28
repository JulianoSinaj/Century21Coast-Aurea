import { aboutText, bannerImage } from "@/data/mockData";
import { OutlineButton, SectionHeading } from "./ui";

/** §2.10 image banner (55vh / 23vh, no text) + §2.11 about box overlapping it (mt -170 / -35). */
export function AboutSection() {
  return (
    <>
      <div
        className="background-image-next-banner container h-[23vh] bg-cover bg-center md:h-[55vh]"
        style={{ backgroundImage: `url(${bannerImage})` }}
        role="img"
        aria-label="Shtëpi moderne natën"
      />
      <div className="container relative mt-[-35px] md:mt-[-170px]">
        <div className="bg-white-97 px-4 pb-16 dark:bg-surface-dark md:px-12 md:pb-24 xl:px-16">
          <SectionHeading
            outline="Tell us"
            title="Agjensia më e madhe real estate në Shqipëri – Century 21 Albania"
            weight={900}
            titleClassName="max-w-[calc(40px_+_8.4em)]"
          />
          <p className="mt-2 pl-[40px] font-barlow text-[18px] leading-[20px] text-grey-60 lg:max-w-[870px]">
            {aboutText}
          </p>
          <div className="mt-10 pl-[40px]">
            <OutlineButton href="/career" tone="black-gold">
              Karriera në Real Estate
            </OutlineButton>
          </div>
        </div>
      </div>
    </>
  );
}
