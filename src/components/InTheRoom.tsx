import { Reveal, SectionHeading } from "./Reveal";
import SmoothImage from "./SmoothImage";

import timbuktooPitch from "@/assets/timbuktoo-stage-pitch.jpg";
import summitSpeaking from "@/assets/hth-summit-2023-speaking.jpg";
import cardiacTalk from "@/assets/nigerian-cardiac-society-talk.jpg";
import jicaVisit from "@/assets/jica-japan-visit.jpg";
import forcardioPortrait from "@/assets/forcardio-portrait.jpg";
import forcardioPitch from "@/assets/hth-africa-forcardio-pitch.jpg";
import ihsBasel from "@/assets/intelligent-health-basel.jpg";
import pitchstorm from "@/assets/techpoint-pitchstorm.jpg";
import summitPanel from "@/assets/hth-summit-2023-panel.jpg";

type Photo = {
  src: string;
  caption: string;
  alt: string;
  /** md+ grid column span */
  span: string;
  /** image box aspect ratio; `stretch` fills the row height on md+ instead */
  aspect: string;
  stretch?: boolean;
  position?: string;
};

const photos: Photo[] = [
  {
    src: timbuktooPitch,
    caption: "UNDP Timbuktoo HealthTech Accelerator Programme",
    alt: "Nelson presenting on stage at the UNDP Timbuktoo HealthTech Accelerator",
    span: "md:col-span-7",
    aspect: "aspect-[3/2]",
  },
  {
    src: summitSpeaking,
    caption: "HealthTech Hub Africa Investor Summit 2023",
    alt: "Nelson speaking on a panel at the HealthTech Hub Africa Investor Summit 2023",
    span: "md:col-span-5",
    aspect: "aspect-[4/5]",
    stretch: true,
    position: "object-top",
  },
  {
    src: cardiacTalk,
    caption: "Presenting at a Nigerian Cardiac Society conference",
    alt: "Nelson presenting at a podium at a Nigerian Cardiac Society conference",
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    src: jicaVisit,
    caption: "JICA, Japan",
    alt: "Nelson with JICA hosts in Japan",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    src: forcardioPortrait,
    caption: "Forcardio",
    alt: "Nelson in a Forcardio t-shirt, seated in an armchair",
    span: "md:col-span-3",
    aspect: "aspect-[3/4]",
    stretch: true,
    position: "object-[70%_60%]",
  },
  {
    src: forcardioPitch,
    caption: "Pitching Forcardio at HealthTech Hub Africa",
    alt: "Nelson pitching Forcardio on stage at HealthTech Hub Africa",
    span: "md:col-span-6",
    aspect: "aspect-[3/2]",
  },
  {
    src: summitPanel,
    caption: "Panel, HealthTech Hub Africa Investor Summit 2023",
    alt: "Panel discussion at the HealthTech Hub Africa Investor Summit 2023",
    span: "md:col-span-6",
    aspect: "aspect-[3/2]",
  },
  {
    src: ihsBasel,
    caption: "Intelligent Health Summit, Basel, Switzerland",
    alt: "Nelson presenting Forcardio to an audience at the Intelligent Health Summit in Basel",
    span: "md:col-span-6",
    aspect: "aspect-[4/3]",
    position: "object-[50%_35%]",
  },
  {
    src: pitchstorm,
    caption: "TechPoint Pitchstorm, finalist",
    alt: "Nelson pitching on stage at TechPoint Pitchstorm, wearing a finalist badge",
    span: "md:col-span-6",
    aspect: "aspect-[4/3]",
    position: "object-[50%_30%]",
  },
];

export default function InTheRoom() {
  return (
    <section id="in-the-room" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="04"
          kicker="In the room"
          title={
            <>
              On stage, on panels, <em>and with partners.</em>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={0.04 * (i % 3)} className={`${p.span} flex flex-col`}>
              <figure className="group flex h-full flex-col">
                <div
                  className={`relative overflow-hidden rounded-2xl border border-border bg-paper-deep shadow-paper ${p.aspect} ${p.stretch ? "md:aspect-auto md:flex-1" : ""}`}
                >
                  <SmoothImage
                    src={p.src}
                    alt={p.alt}
                    loading={i < 2 ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full object-cover ${p.position ?? "object-center"} [transition:opacity_500ms,transform_700ms] group-hover:scale-[1.03]`}
                  />
                </div>
                <figcaption className="mt-3 flex gap-3 text-sm leading-snug">
                  <span className="font-display text-accent text-base leading-none pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground/80">{p.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
