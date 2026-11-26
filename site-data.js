/* =====================================================================
   SITE-DATA.JS  –  the ONLY file you need to edit to update your site.
   ---------------------------------------------------------------------
   • Anything marked (placeholder) is NOT real. Replace it with your own.
   • Videos: paste a YouTube, Vimeo or direct .mp4/.webm link into "video".
     Host big files outside GitHub (YouTube, Vimeo, Cloudflare R2, Bunny...).
   • Thumbnails: paste an image link into "thumb". YouTube links get an
     automatic thumbnail if you leave "thumb" empty.
   • To add a project: copy one { ... } block in "projects", paste it below
     the last one (keep the comma between blocks) and change the text.
   • "category" must match one of the names in "categories" exactly.
   ===================================================================== */
window.SITE = {
  name: "Uditya Pratim Das",
  role: "Video Editor",
  intro: "Professional video editor shaping raw footage into clear, gripping visual stories through precise cuts, rhythm, colour and sound. Commercials, reels, cinematic edits, talking-head videos and wedding films.",

  contact: {
    phone: { display: "+91 60024 92649", href: "+916002492649" },   // digits with country code, no spaces
    whatsapp: { display: "+91 80116 64235", number: "918011664235" },   // digits with country code, no + or spaces
    email: "udityapratimdas@gmail.com",
    instagram: { handle: "@b2k.editzzz", url: "https://www.instagram.com/b2k.editzzz" },
    ctaText: "Let’s Work Together",
    ctaSubject: "Project enquiry from your portfolio"
  },

  about: {
    intro: "I’m Uditya, a freelance video editor. I enjoy working with different kinds of footage and finding the best way to tell a story through it. From reels to commercial and cinematic videos, I like keeping things simple, engaging and well-paced.",
    experience: "I’ve been in this field for five years: three years as a hobby and two years professionally. I started video editing out of curiosity, eventually found my creative side in it, and began working professionally. Currently I’m an intern at UNIQWAY and FOMORA.",
    approach: "I start by going through the footage and figuring out the story. I look at similar content for inspiration, find a strong hook, and build the edit around it. I focus on maintaining the storyline with the right pacing, and whenever possible, I leave the viewer with a point of curiosity that makes them want to keep watching.",
    software: ["DaVinci Resolve", "CapCut", "Canva"]
  },

  services: ["Video editing", "Colour grading", "Sound design"],

  showreel: {
    title: "Showreel",
    description: "(placeholder) A short cut of my best work.",
    video: "",       // paste your showreel link here
    thumb: "",       // optional image link
    duration: ""     // e.g. "1:00"
  },

  categories: ["Commercials", "Reels", "Cinematic Edits", "Talking Head Videos", "Wedding Films"],

  projects: [
    { title: "Commercial project title (placeholder)", category: "Commercials",
      description: "(placeholder) Describe the project in one or two sentences: the goal, the story and what you edited.",
      role: "(placeholder) e.g. Editor, Colourist", video: "", thumb: "", duration: "" },
    { title: "Reel project title (placeholder)", category: "Reels",
      description: "(placeholder) Describe the project in one or two sentences.",
      role: "(placeholder) e.g. Editor, Motion titles", video: "", thumb: "", duration: "" },
    { title: "Cinematic edit title (placeholder)", category: "Cinematic Edits",
      description: "(placeholder) Describe the project in one or two sentences.",
      role: "(placeholder) e.g. Editor, Colour grade", video: "", thumb: "", duration: "" },
    { title: "Talking head project title (placeholder)", category: "Talking Head Videos",
      description: "(placeholder) Describe the project in one or two sentences.",
      role: "(placeholder) e.g. Editor, Sound clean-up", video: "https://drive.google.com/file/d/1n_goWA9PZqkxOG-BDVoFvuDXUdnJS853/view?usp=sharing", thumb: "", duration: "" },
    { title: "Wedding film title (placeholder)", category: "Wedding Films",
      description: "(placeholder) Describe the film in one or two sentences.",
      role: "(placeholder) e.g. Editor, Storyteller", video: "", thumb: "", duration: "" }
  ],

  /* The six clips on the homepage timeline. Keep six entries, in this order.
     Each popup has a picture area at the top. To fill it, put a link or file path
     in "image" (for example "images/about.jpg") or a video link in "video".
     Leave both empty and a simple decorative graphic is shown instead.
     Best image shape: portrait 9:16 (for example 1080 x 1920). */
  timeline: [
    { label: "about", image: "", title: "About me", text: "Video editor who turns raw footage into clear, gripping stories.", chips: ["Storytelling", "Pacing", "Clean cuts"] },
    { label: "showreel", title: "Showreel", text: "Watch a quick cut of my best work.", chips: ["Best of"], action: "showreel" },
    { label: "services", image: "", title: "What I edit", text: "Reels, commercial and cinematic videos, talking-head videos and wedding films.", chips: ["Video editing", "Colour grading", "Sound design"] },
    { label: "process", image: "", title: "How we work", text: "Brief, rough cut, feedback, then final delivery in the format you need.", chips: ["Brief", "Rough cut", "Feedback", "Delivery"] },
    { label: "tools", image: "", title: "Tools", text: "The software behind my edits.", chips: ["DaVinci Resolve", "CapCut", "Canva"] },
    { label: "hello", image: "", title: "Work with me", text: "Tell me about your project and I will reply with a plan and timeline.", chips: ["Email", "Instagram", "Phone"], action: "contact" }
  ]
};
