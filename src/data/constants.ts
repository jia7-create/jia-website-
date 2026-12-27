// order = keycap layout, 4 per row (4 x 4 square custom macro pad = 16 keys)
export enum SkillNames {
  FIGMA = "figma",
  AI = "illustrator",
  RESEARCH = "research",
  IXD = "interaction",
  INTERVIEWS = "interviews",
  H_READING = "h-reading",
  H_GAMES = "h-games",
  UI = "ui",
  XD = "experience",
  SPATIAL = "spatial",
  PTEDX = "p-tedx-pesu",
  P0 = "p-learning-street",
  P1 = "p-mission-pluto",
  P2 = "p-hostell",
  P3 = "p-pawtrack",
  P4 = "p-namma-metro",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Special physical keycap treatment, e.g. translucent frosted cap over a mechanical switch stem. */
  keyStyle?: "standard" | "clearSwitch";
  /** Mechanical switch stem color when keyStyle === "clearSwitch". */
  stemColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  // Row 1 — Design Craft (5 keys: Cream, Pastel Pink, Pebble, Rose, Clear Yellow-Stem Switch)
  [SkillNames.FIGMA]: {
    id: 1,
    name: "figma",
    label: "Figma",
    shortDescription: "Where my screens and flows take shape.",
    color: "#f4efe6",
    icon: "/assets/keyboard/logos/k-figma.svg",
    keyboardColor: "#f4efe6",
  },
  [SkillNames.AI]: {
    id: 2,
    name: "illustrator",
    label: "Adobe Illustrator",
    shortDescription: "Vectors, identities and print.",
    color: "#f5b0ca",
    icon: "/assets/keyboard/logos/k-illustrator.svg",
    keyboardColor: "#f5b0ca",
  },
  [SkillNames.RESEARCH]: {
    id: 3,
    name: "research",
    label: "UX Research",
    shortDescription: "Understanding people before designing.",
    color: "#dcd8d0",
    icon: "/assets/keyboard/logos/k-research.svg",
    keyboardColor: "#dcd8d0",
  },
  [SkillNames.INTERVIEWS]: {
    id: 4,
    name: "interviews",
    label: "User Interviews",
    shortDescription: "Listening first.",
    color: "#df85a6",
    icon: "/assets/keyboard/logos/k-interviews.svg",
    keyboardColor: "#df85a6",
  },
  [SkillNames.IXD]: {
    id: 5,
    name: "interaction",
    label: "Interaction Design",
    shortDescription: "How things respond to people.",
    color: "#facc15",
    icon: "/assets/keyboard/logos/k-switch.svg",
    keyboardColor: "#fff5f9",
    keyStyle: "clearSwitch",
    stemColor: "#facc15",
  },

  // Row 2 — Design + TWO Special Hobby Keys right in the center (Books & Board Games)
  [SkillNames.UI]: {
    id: 6,
    name: "ui",
    label: "UI & Wireframing",
    shortDescription: "Rough ideas to clear, friendly interfaces.",
    color: "#f5b0ca",
    icon: "/assets/keyboard/logos/k-ui.svg",
    keyboardColor: "#f5b0ca",
  },
  [SkillNames.H_READING]: {
    id: 7,
    name: "h-reading",
    label: "Reading & Books",
    shortDescription: "Hobby: click or press to open my bookshelf",
    color: "#e8551e",
    icon: "/assets/keyboard/logos/k-reading.svg",
    keyboardColor: "#e8551e",
  },
  [SkillNames.H_GAMES]: {
    id: 8,
    name: "h-games",
    label: "Board Games",
    shortDescription: "Hobby: click or press for my 5 favourite games",
    color: "#6e815f",
    icon: "/assets/keyboard/logos/k-boardgames.svg",
    keyboardColor: "#6e815f",
  },
  [SkillNames.XD]: {
    id: 9,
    name: "experience",
    label: "Experience Design",
    shortDescription: "Designing moments beyond the screen.",
    color: "#eab308",
    icon: "/assets/keyboard/logos/k-experience.svg",
    keyboardColor: "#f4efe6",
  },
  [SkillNames.SPATIAL]: {
    id: 10,
    name: "spatial",
    label: "Spatial Design",
    shortDescription: "Spaces people move through.",
    color: "#df85a6",
    icon: "/assets/keyboard/logos/k-spatial.svg",
    keyboardColor: "#df85a6",
  },
  [SkillNames.PTEDX]: {
    id: 11,
    name: "p-tedx-pesu",
    label: "TEDx PESU",
    shortDescription: "Project: click or press to open slide deck",
    color: "#e62b1e",
    icon: "/assets/keyboard/logos/k-tedx.svg",
    keyboardColor: "#f4efe6",
  },

  // Selected Projects
  [SkillNames.P0]: {
    id: 12,
    name: "p-learning-street",
    label: "Learning Street",
    shortDescription: "Project: click or press to open",
    color: "#f4efe6",
    icon: "/assets/keyboard/logos/k-learning-street.svg",
    keyboardColor: "#f4efe6",
  },
  [SkillNames.P1]: {
    id: 13,
    name: "p-mission-pluto",
    label: "Mission Pluto",
    shortDescription: "Project: click or press to open",
    color: "#f5b0ca",
    icon: "/assets/keyboard/logos/k-mission-pluto.svg",
    keyboardColor: "#f5b0ca",
  },
  [SkillNames.P2]: {
    id: 14,
    name: "p-hostell",
    label: "HosTell",
    shortDescription: "Project: click or press to open",
    color: "#dcd8d0",
    icon: "/assets/keyboard/logos/k-hostell.svg",
    keyboardColor: "#dcd8d0",
  },
  [SkillNames.P3]: {
    id: 15,
    name: "p-pawtrack",
    label: "PawTrack",
    shortDescription: "Project: click or press to open",
    color: "#df85a6",
    icon: "/assets/keyboard/logos/k-pawtrack.svg",
    keyboardColor: "#df85a6",
  },
  [SkillNames.P4]: {
    id: 16,
    name: "p-namma-metro",
    label: "Namma Metro",
    shortDescription: "Project: click or press to open",
    color: "#f4efe6",
    icon: "/assets/keyboard/logos/k-namma-metro.svg",
    keyboardColor: "#f4efe6",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
