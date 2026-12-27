import { ReactNode } from "react";
import TedxDeck from "@/components/sections/tedx-deck";

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const make = (
  id: string,
  title: string,
  category: string,
  about: string,
  part: string,
  live: string,
  extraImages?: { src: string; caption: string }[]
): Project => {
  const src = `/assets/projects-screenshots/${id}.jpg?v=hd`;
  return {
    id,
    title,
    category,
    live,
    src,
    screenshots: [`${id}.jpg`],
    skills: { frontend: [], backend: [] },
    content: (
      <div className="font-mono space-y-5">
        <p className="leading-relaxed">{about}</p>
        <p className="leading-relaxed">
          <strong>My part:</strong> {part}
        </p>
        {extraImages && extraImages.length > 0 ? (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {extraImages.map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-xl border border-[#f4a7c1]/20 bg-black/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <figcaption className="px-3.5 py-2 text-xs text-[#f4a7c1]/80">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
              <figure className="overflow-hidden rounded-xl border border-[#f4a7c1]/20 bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={title}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="px-3.5 py-2 text-xs text-[#f4a7c1]/80">
                  Live laser-maze installation setup
                </figcaption>
              </figure>
            </div>
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={src} alt={title} className="w-full rounded-lg" />
        )}
      </div>
    ),
  };
};

const projects: Project[] = [
  {
    id: "tedx-pesu",
    title: "TEDx PESU",
    category: "Branding \u00b7 Spatial",
    live: "",
    src: "/assets/projects-screenshots/tedx-pesu.webp",
    screenshots: ["tedx-pesu.webp"],
    skills: { frontend: [], backend: [] },
    content: <TedxDeck />,
  },
  make(
    "learning-street",
    "Learning Street",
    "UX/UI \u00b7 Solo",
    "Making revision feel as fun as playing on the streets. An Indian neighbourhood where subjects are houses, street games become recall activities and stone towers show progress.",
    "UX/UI and interaction design (solo project).",
    ""
  ),
  make(
    "mission-pluto",
    "Mission Pluto",
    "IoT experience",
    "Pluto is missing. Find it. A space-themed IoT experience where players become scientists, working through laser beams to identify, locate and retrieve Pluto.",
    "Experience design, print field-guides, and laser setup, in a team with Vrinda B.",
    "",
    [
      {
        src: "/assets/projects-screenshots/mission-pluto-1.jpg",
        caption: "Scientist mission dossier — 01 Identifying, 02 Locating & 03 Pluto Retrieved",
      },
      {
        src: "/assets/projects-screenshots/mission-pluto-2.jpg",
        caption: "Tri-fold mission briefing booklets & stage progression cards",
      },
      {
        src: "/assets/projects-screenshots/mission-pluto-3.jpg",
        caption: "Classified mission envelope & decoding field kit",
      },
    ]
  ),
  make(
    "hostell",
    "HosTell",
    "App \u00b7 Team",
    "A home away from home, in one app. Students get announcements, request leave, check schedules and report complaints, while wardens approve requests and post updates once.",
    "Slot booking and laundry updates. Hostel students come from very different backgrounds, so we wanted one clear place that works for more of them.",
    "https://www.behance.net/gallery/260068337/HosTell-App-Bridging-Student-Warden-Experiences"
  ),
  make(
    "pawtrack",
    "PawTrack",
    "Service design \u00b7 Team",
    "From street rescue to forever home. A connected service for a Bengaluru animal shelter covering rescue, medical care and adoption.",
    "Research and the Medicare system. I studied what medics need and proposed automatic syncing between the hardware device and the computer, so logging on a phone would not take time away from the medic and the dog.",
    "https://www.behance.net/gallery/259945843/PawTrack-Rethinking-Animal-Rescue-UX-Case-Study"
  ),
  make(
    "namma-metro",
    "Namma Metro",
    "App concept \u00b7 Team",
    "One app for the whole commute: ticketing, wayfinding and parking for Bengaluru\u2019s metro.",
    "Navigation and research: real-time maps, navigating without Wi-Fi, and haptic alerts for tired commuters who may miss stop announcements.",
    "https://www.behance.net/gallery/249382859/NAMMA-METRO-CASE-STUDY"
  ),
];

export default projects;
