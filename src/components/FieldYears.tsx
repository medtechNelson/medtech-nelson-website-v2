import { Play } from "lucide-react";
import ImageCarousel from "./ImageCarousel";
import VideoGallery, { type FieldVideo } from "./VideoGallery";
import { Reveal, SectionHeading } from "./Reveal";

import nelsonField from "@/assets/nelson-field-1.jpg";
import nelsonCtScanner from "@/assets/nelson-ct-scanner.jpeg";
import field2479 from "@/assets/field-2479.jpg";
import field6957 from "@/assets/field-6957.jpg";
import field6249 from "@/assets/field-6249.jpg";
import field6531 from "@/assets/field-6531.jpg";
import fieldGeGantry1 from "@/assets/field-ge-gantry-1.jpg";
import fieldMriInstall1 from "@/assets/field-mri-install-1.jpg";
import nelsonXray1 from "@/assets/nelson-xray-install-1.jpeg";
import siemensGoNow1 from "@/assets/siemens-somatom-go-1.jpg";
import ankeMri1 from "@/assets/anke-mri-install-1.jpg";
import ankeCtGantryInternal from "@/assets/anke-ct-gantry-internal-2020.jpg";

import coverAnke64 from "@/assets/anke-anatom64-installation-cover.jpg";
import coverGeTank from "@/assets/ge-brightspeed-tank-replacement-cover.jpg";
import coverGeMotor from "@/assets/ge-lightspeed-axial-rotator-motor-cover.jpg";
import coverSiemensLust from "@/assets/siemens-lust-dpu-replacement-calibration-cover.jpg";
import coverSiemensFoc from "@/assets/siemens-sensation-foc-dpu-troubleshooting-cover.jpg";
import coverGeneral from "@/assets/general-medical-equipment-2015-2016-cover.jpg";

import videoAnke64 from "@/assets/anke-anatom64-installation.mp4";
import videoGeTank from "@/assets/ge-brightspeed-tank-replacement.mp4";
import videoGeMotor from "@/assets/ge-lightspeed-axial-rotator-motor.mp4";
import videoSiemensLust from "@/assets/siemens-lust-dpu-replacement-calibration.mp4";
import videoSiemensFoc from "@/assets/siemens-sensation-foc-dpu-troubleshooting.mp4";
import videoGeneral from "@/assets/general-medical-equipment-2015-2016.mp4";

const photos = [
  { src: nelsonCtScanner, label: "Beside a CT scanner during the field service years" },
  { src: nelsonField, label: "Siemens CT · gantry-to-table alignment" },
  { src: siemensGoNow1, label: "Siemens SOMATOM go.Now 32-slice installation" },
  { src: field2479, label: "Siemens SOMATOM · detector inspection" },
  { src: field6957, label: "CT gantry internals · slip-ring and DAS service" },
  { src: fieldGeGantry1, label: "GE LightSpeed gantry · covers off" },
  { src: field6531, label: "Anke Anatom 64-slice · installation and handover" },
  { src: ankeCtGantryInternal, label: "Anke CT gantry · internal assembly and detector array" },
  { src: ankeMri1, label: "Anke MRI installation" },
  { src: field6249, label: "Siemens MAGNETOM C · coil signal diagnostics" },
  { src: fieldMriInstall1, label: "Open MRI · magnet base installation" },
  { src: nelsonXray1, label: "Digital X-ray · Bucky table and wall stand" },
];

const videos: FieldVideo[] = [
  {
    src: videoGeTank,
    poster: coverGeTank,
    duration: 107,
    title: "GE BrightSpeed: tank replacement",
  },
  {
    src: videoAnke64,
    poster: coverAnke64,
    duration: 60,
    title: "Anke Anatom 64: full installation",
  },
  {
    src: videoSiemensFoc,
    poster: coverSiemensFoc,
    duration: 69,
    title: "Siemens: gantry standby fault, FOC and DPU",
  },
  {
    src: videoSiemensLust,
    poster: coverSiemensLust,
    duration: 201,
    title: "Siemens: LUST and DPU replacement",
  },
  {
    src: videoGeMotor,
    poster: coverGeMotor,
    duration: 57,
    title: "GE LightSpeed: axial motor fault",
  },
  {
    src: videoGeneral,
    poster: coverGeneral,
    duration: 155,
    title: "Early years: general medical equipment",
  },
];

export default function FieldYears() {
  return (
    <section id="field-years" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="05"
          kicker="Field years"
          title={
            <>
              Five years <em>on the hospital floor.</em>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <p className="text-lg leading-relaxed text-foreground/85">
              Before the products, I installed and repaired CT, MRI and digital radiography systems
              in client hospitals, and configured PACS and DICOM connections. Siemens, GE and Anke
              equipment, from first install to fault-finding at the board level.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <ImageCarousel images={photos} />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="kicker mb-5 flex items-center gap-2">
            <Play size={12} /> Repair and installation footage
          </p>
          <VideoGallery videos={videos} />
        </Reveal>
      </div>
    </section>
  );
}
