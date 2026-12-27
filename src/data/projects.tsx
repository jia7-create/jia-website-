import { ReactNode } from "react";
import ProjectDeck, { type DeckSlide } from "@/components/sections/project-deck";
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

const makeDeckProject = (
  id: string,
  title: string,
  category: string,
  live: string,
  slides: DeckSlide[],
  accent = "#f4a7c1"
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
    content: <ProjectDeck slides={slides} accent={accent} />,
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
  makeDeckProject(
    "learning-street",
    "Learning Street",
    "UX/UI \u00b7 Solo",
    "",
    [
      {
        title: "Making Revision Feel Like Playing on the Street",
        body: "An interactive Indian street neighbourhood where school subjects are houses you walk into, classic street games become active-recall exercises, and stacked stone towers visually track your mastery.",
        images: [
          {
            src: "/assets/projects-screenshots/learning-street.jpg?v=hd",
            alt: "Learning Street cover and interface",
            fit: "contain",
            bg: "#FFF9D5",
          },
        ],
      },
      {
        title: "My Role & Design Insight",
        body: "I designed Learning Street independently from initial concept to final UI, visual illustration direction, and interaction flows.",
        layout: "insight",
        highlights: [
          {
            heading: "My Role · Solo UX/UI & Interaction Designer",
            text: "Owned the spatial neighbourhood metaphor, recall game loops, illustrated house systems, and responsive interface end-to-end.",
          },
          {
            heading: "Key Insight · Replacing Exam Dread with Play",
            text: "Students rarely avoid revision because they lack study material—sterile checklists and progress bars trigger test anxiety. Turning recall into familiar street play makes coming back feel natural.",
          },
        ],
      },
    ]
  ),
  makeDeckProject(
    "mission-pluto",
    "Mission Pluto",
    "IoT experience",
    "",
    [
      {
        title: "Pluto Is Missing. Find It.",
        body: "A physical space-themed IoT experience where players become scientists—decoding clues, navigating an active laser field, and recovering Pluto through tactile hardware sensors and printed field dossiers.",
        images: [
          {
            src: "/assets/projects-screenshots/mission-pluto-1.jpg",
            alt: "Mission Pluto scientist briefing spreads",
            fit: "cover",
            bg: "#090909",
          },
        ],
      },
      {
        title: "My Role & Live Laser Installation",
        body: "Built in a two-person team with Vrinda B., I focused on shaping the physical room experience and rigging the interactive laser-maze setup.",
        bullets: [
          "Role: Experience design, print field-guides, and physical laser setup (with Vrinda B.)",
          "Calibrated mirror bounce angles and LDR light-sensor triggers in a darkened room so breaking a beam responded immediately",
          "Balanced physical tension, spatial flow, and tactile clue discovery without relying on screens",
        ],
        images: [
          {
            src: "/assets/projects-screenshots/mission-pluto.jpg?v=hd",
            alt: "Live green laser-maze setup",
            fit: "cover",
            bg: "#030303",
          },
        ],
      },
      {
        title: "Scientist Briefing Booklets & Field Kit",
        body: "To keep players immersed inside the mission rather than staring at a phone, we paired the room with tri-fold progression manuals (01 Identifying, 02 Locating, 03 Pluto Retrieved) and sealed decoding envelopes.",
        layout: "duo",
        images: [
          {
            src: "/assets/projects-screenshots/mission-pluto-2.jpg",
            alt: "Mission Pluto tri-fold booklets",
            fit: "cover",
            bg: "#eaeaea",
          },
          {
            src: "/assets/projects-screenshots/mission-pluto-3.jpg",
            alt: "Mission Pluto classified envelope and card kit",
            fit: "cover",
            bg: "#3b3d40",
          },
        ],
      },
    ]
  ),
  makeDeckProject(
    "hostell",
    "HosTell",
    "App \u00b7 Team",
    "https://www.behance.net/gallery/260068337/HosTell-App-Bridging-Student-Warden-Experiences",
    [
      {
        title: "A Home Away From Home, in One App",
        body: "HosTell brings everyday hostel life into one dependable place—students check announcements, book slots, track laundry, request leave, and log complaints, while wardens approve and post updates once.",
        images: [
          {
            src: "/assets/projects-screenshots/hostell.jpg?v=hd",
            alt: "HosTell app cover and mobile screens",
            fit: "contain",
            bg: "#F8F8FA",
          },
        ],
      },
      {
        title: "My Role & Biggest Insight",
        body: "Beyond interface screens, working on HosTell taught me how much cultural diversity and technical plumbing shape whether a campus product actually works.",
        layout: "insight",
        highlights: [
          {
            heading: "My Role · Slot Booking, Laundry & Firebase Backend",
            text: "Designed the slot-booking and live laundry-update flows, and learned Firebase hands-on to wire our front-end features directly into a working backend.",
          },
          {
            heading: "Biggest Insight · Bridging Language & Cultural Gaps",
            text: "India is deeply diverse—no two students share the exact same hostel habits, and many struggle to voice complaints in person due to language barriers. One clear, structured platform gives every student an equal voice.",
          },
        ],
      },
    ]
  ),
  makeDeckProject(
    "pawtrack",
    "PawTrack",
    "Service design \u00b7 Team",
    "https://www.behance.net/gallery/259945843/PawTrack-Rethinking-Animal-Rescue-UX-Case-Study",
    [
      {
        title: "From Street Rescue to Forever Home",
        body: "A connected service system for an animal shelter in Bengaluru—linking street-rescue intake, daily medical rehabilitation, and verified adoptions so a dog's story and care record stay intact across every handover.",
        images: [
          {
            src: "/assets/projects-screenshots/pawtrack.jpg?v=hd",
            alt: "PawTrack service design overview",
            fit: "contain",
            bg: "#FAF9F5",
          },
        ],
      },
      {
        title: "My Role & Biggest Insight — Medicare Design",
        body: "I owned research and service design for the Medicare stage—studying how shelter medics treat and rehabilitate rescued dogs day to day.",
        layout: "insight",
        highlights: [
          {
            heading: "My Role · Medicare Research & Hardware-Sync Pitch",
            text: "Observed clinic workflows to understand what medics actually need mid-treatment, and pitched an automatic sync system between the smart physiotherapy hardware sleeve and the clinic computer.",
          },
          {
            heading: "Biggest Insight · Never Steal Time From the Dog",
            text: "A mobile app sounds convenient on paper, but logging into a phone screen mid-session takes a medic's hands and attention away from an injured dog. Automatic background syncing keeps care hands-on.",
          },
        ],
      },
    ]
  ),
  makeDeckProject(
    "namma-metro",
    "Namma Metro",
    "App concept \u00b7 Team",
    "https://www.behance.net/gallery/249382859/NAMMA-METRO-CASE-STUDY",
    [
      {
        title: "One App for the Whole Bengaluru Commute",
        body: "An end-to-end metro companion combining QR ticketing, station wayfinding, live line navigation, and last-mile parking into a single calm commuter flow.",
        images: [
          {
            src: "/assets/projects-screenshots/namma-metro.jpg?v=hd",
            alt: "Namma Metro app concept cover",
            fit: "contain",
            bg: "#F6EEE7",
          },
        ],
      },
      {
        title: "My Role & Biggest Insight — Navigation",
        body: "I led the navigation research and design—combining technical exploration of real-time mapping with in-depth commuter interviews.",
        layout: "insight",
        highlights: [
          {
            heading: "My Role · Real-Time APIs & Offline Transit Mapping",
            text: "Explored how Google Maps APIs and live transit data operate, and designed navigation that continues working reliably underground and without Wi-Fi.",
          },
          {
            heading: "Biggest Insight · Haptic Alerts for Exhausted Riders",
            text: "Through interviews, we found that even when loudspeaker announcements play, tired commuters often zone out and miss hearing their stop. Haptic vibration alerts gently tap their attention right before arrival.",
          },
        ],
      },
    ]
  ),
];

export default projects;
