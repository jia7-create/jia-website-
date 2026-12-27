"use client";

import React from "react";
import ProjectDeck, { type DeckSlide } from "./project-deck";

const TEDX_SLIDES: DeckSlide[] = [
  {
    title: "TEDx PESU — Contrast in Convergence",
    body: "How do conflicting perspectives sharpen one another when they meet on the same stage? For TEDx PESU, I led the visual direction and built a unified design system spanning digital campaigns, campus print, wearable merchandise, and the physical auditorium stage.",
    bullets: [
      "Role: Design Head — Independent digital design and visual direction",
      "Complete digital branding, logo system, and graphic language",
      "Social media creatives, recruitment campaigns, print collateral & merchandise",
      "Collaboration: Physical stage installation conceptualised & built with Vashini (Co-Head)",
    ],
    images: [
      {
        src: "/assets/projects-screenshots/tedx-pesu.webp",
        alt: "TEDx PESU Contrast in Convergence brand construction sheet",
        fit: "cover",
        bg: "#120608",
      },
    ],
  },
  {
    title: "Turning the 'X' into a Meeting Point",
    body: "The theme 'Contrast in Convergence' lives inside the TEDx 'X' itself. One stroke stays stark, geometric, and solid black; the intersecting stroke carries fluid crimson contour lines weaving through one another—representing distinct voices converging without losing their individual texture.",
    bullets: [
      "High-contrast palette anchored in TEDx Crimson (#E62B1E), pitch black, and warm paper white",
      "Modular wave-line mesh adaptable across dark, light, and red surfaces",
    ],
    images: [
      {
        src: "/assets/projects-screenshots/tedx/motif-x.jpg",
        alt: "TEDx PESU intersecting X motif with contour wave lines",
        fit: "contain",
        bg: "#ffffff",
      },
    ],
  },
  {
    title: "Setting the Tone Before Theme Reveal",
    body: "Before tickets or speakers were announced, the visual identity had to rally the student body. I designed bold, high-contrast recruitment banners and custom line iconography for all five verticals—Marketing, Content & Curation, Event Management, Video Editing, and Design.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/recruitment.jpg",
        alt: "TEDx PESU We Are Recruiting banner",
        fit: "contain",
        bg: "#000000",
      },
    ],
  },
  {
    title: "Meet the Team — Auditorium Pixel Series",
    body: "Instead of standard headshot templates, I illustrated an 8-bit auditorium grid where rows of red and black theatre seats spell out 'MEET THE TEAM' across a connected Instagram carousel—bringing playfulness and instant feed recognition to our campaign.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/social.jpg",
        alt: "TEDx PESU Meet the Team Instagram pixel series",
        fit: "cover",
        bg: "#f6f6f6",
      },
    ],
  },
  {
    title: "From 20-Foot Banners to Pocket Guides",
    body: "Every touchpoint across PES University carried the same sweeping red contour ribbon—from the main entrance arch banner and lobby LED screens down to a tactile tri-fold programme guide introducing speakers, performers, and the theme narrative.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/collateral.jpg",
        alt: "TEDx PESU campus banners, posters, and tri-fold event brochure",
        fit: "cover",
        bg: "#ece7e1",
      },
    ],
  },
  {
    title: "Identity You Can Wear",
    body: "To unite the organizing crew and give attendees keepsakes worth holding onto, I extended the flowing linework onto custom 'Design Core' zip jackets, three colorway lanyards (black, crimson, and white), and glossy X-motif button pins.",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/lanyards.jpg",
        alt: "TEDx PESU lanyards in three colorways",
        fit: "cover",
        bg: "#111111",
      },
      {
        src: "/assets/projects-screenshots/tedx/pins.jpg",
        alt: "TEDx PESU button badge pins",
        fit: "cover",
        bg: "#1b1b1b",
      },
      {
        src: "/assets/projects-screenshots/tedx/jacket.jpg",
        alt: "TEDx PESU Design Core crew jacket",
        fit: "contain",
        bg: "#ffffff",
      },
    ],
    layout: "trio",
  },
  {
    title: "Bringing Convergence Onto the Stage",
    body: "Working hands-on with my Co-Head Vashini, we translated the 2D identity into a multi-tiered red-and-black hourglass sculpture crowned with a dimensional red 'X' and suspended white perspective frames—paired with freestanding 3D TEDxPESU stage letterforms.",
    credit: "Collaborative physical build: Jia Arun & Vashini (Co-Head)",
    images: [
      {
        src: "/assets/projects-screenshots/tedx/stage-duo.jpg",
        alt: "Physical red and black tiered X stage installation",
        fit: "cover",
        bg: "#181010",
      },
      {
        src: "/assets/projects-screenshots/tedx/stage-letters.jpg",
        alt: "Freestanding 3D TEDxPESU stage letterforms",
        fit: "cover",
        bg: "#181010",
      },
      {
        src: "/assets/projects-screenshots/tedx/stage-live.jpg",
        alt: "Speaker live on the TEDx PESU stage",
        fit: "cover",
        bg: "#181010",
      },
    ],
    layout: "trio",
  },
];

export default function TedxDeck() {
  return <ProjectDeck slides={TEDX_SLIDES} accent="#e62b1e" />;
}
