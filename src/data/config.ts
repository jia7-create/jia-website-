const config = {
  title: "Jia Arun | Designer",
  description: {
    long: "I'm a third-year design student passionate about exploring how design intersects with technology, people, and everyday experiences. I enjoy turning observations into ideas, and translating complex problems into thoughtful, meaningful solutions.",
    short: "Portfolio of Jia Arun, designer and curious thinker.",
  },
  keywords: ["Jia Arun", "portfolio", "UX design", "experience design"],
  author: "Jia Arun",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Designer and curious thinker",
  email: "jiaarun.10@gmail.com",
  site: "https://jia-website-one.vercel.app",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/jia-arun-a0237431b",
    instagram: "",
    facebook: "",
    github: "",
    behance: "https://www.behance.net/jiaarun1",
  },
};
export { config };
