export type BookItem = {
  title: string;
  author: string;
  spineColor: string;
  textColor?: string;
  isRecent?: boolean;
  note?: string;
};

export type BoardGameItem = {
  id: string;
  title: string;
  tag: string;
  color: string;
  icon: string;
  blurb: string;
};

export const READING_NOTE =
  "I keep reading books because I'm genuinely scared of losing the ability to interpret things for myself in a future shaped by AI. Reading makes me slow down, sit with nuance, and form my own meaning.";

export const BOOKS: BookItem[] = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    spineColor: "#e8551e",
    textColor: "#fff8f0",
    isRecent: true,
    note: "Most recent read",
  },
  {
    title: "Why Fish Don't Exist",
    author: "Lulu Miller",
    spineColor: "#12948a",
    textColor: "#f0fdfa",
  },
  {
    title: "The Pain Gap",
    author: "Anushay Hossain",
    spineColor: "#df85a6",
    textColor: "#1f0d14",
  },
  {
    title: "On Earth We're Briefly Gorgeous",
    author: "Ocean Vuong",
    spineColor: "#592c6b",
    textColor: "#fdf4ff",
  },
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    spineColor: "#eab308",
    textColor: "#241708",
  },
  {
    title: "The Book Thief",
    author: "Markus Zusak",
    spineColor: "#c84b2c",
    textColor: "#fff8f0",
  },
  {
    title: "Intermezzo",
    author: "Sally Rooney",
    spineColor: "#f4efe6",
    textColor: "#23181d",
  },
  {
    title: "Heaven",
    author: "Mieko Kawakami",
    spineColor: "#f5b0ca",
    textColor: "#23181d",
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    spineColor: "#6e815f",
    textColor: "#f7f4eb",
  },
  {
    title: "Six of Crows",
    author: "Leigh Bardugo",
    spineColor: "#2e2938",
    textColor: "#fef08a",
  },
];

export const BOARD_GAMES: BoardGameItem[] = [
  {
    id: "catan",
    title: "Catan",
    tag: "Resource Trading · Strategy",
    color: "#eab308",
    icon: "/assets/keyboard/logos/k-catan.svg",
    blurb: "Hex islands, longest-road races, and suspiciously intense negotiations over sheep and wheat.",
  },
  {
    id: "pandemic",
    title: "Pandemic",
    tag: "Cooperative · Crisis Planning",
    color: "#12948a",
    icon: "/assets/keyboard/logos/k-pandemic.svg",
    blurb: "Everyone around the table thinking four turns ahead together before the next outbreak chain hits.",
  },
  {
    id: "mars",
    title: "Terraforming Mars",
    tag: "Engine Building · Sci-Fi",
    color: "#c84b2c",
    icon: "/assets/keyboard/logos/k-mars.svg",
    blurb: "Long-horizon systems thinking—balancing heat, oxygen, and oceans to turn the red planet habitable.",
  },
  {
    id: "ticket",
    title: "Ticket to Ride",
    tag: "Route Building · Set Collection",
    color: "#6e815f",
    icon: "/assets/keyboard/logos/k-ticket.svg",
    blurb: "Quietly hoarding train cards until the exact moment to claim a cross-country rail corridor.",
  },
  {
    id: "scotland-yard",
    title: "Scotland Yard",
    tag: "Hidden Movement · Deduction",
    color: "#592c6b",
    icon: "/assets/keyboard/logos/k-scotland.svg",
    blurb: "Tracking taxi, bus, and underground clues across London to corner Mr. X before the final move.",
  },
];
