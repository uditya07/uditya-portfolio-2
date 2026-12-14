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
  intro: "A video editor driven by curiosity about filmmaking. I look beyond the footage, focusing on storytelling, composition, pacing and sound to create edits that keep people watching.",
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
    video: "https://drive.google.com/file/d/1ugMZ5s0TGBFI19cUQTQLfHH0PWjYAmEz/preview",       // paste your showreel link here
    thumb: "https://drive.google.com/thumbnail?id=1PsbV4PY8CQs1byPHmKgRjmQzgXp3rTvm&sz=w1600",       // optional image link
    duration: ""     // e.g. "1:00"
  },

  categories: ["Commercials", "Reels", "Cinematic Edits", "Talking Head Videos", "Wedding Films"],

projects: [
    { title: "SB GOLD jewellery (COMMERCIAL)", category: "Commercials",
      ratio: "9:16",
      description: "(sb gold) I color graded the footage, and mantained visual hierarchy and typography.",
      role: "Editor, Colourist", video: "https://drive.google.com/file/d/1GxNRwWdVEwAJBboRJ9cU5i5qhEPnH07L/view?usp=drive_link", thumb: "https://drive.google.com/thumbnail?id=1v0PVh0Y6Pd7tmI5LZcQtkFyYwojFZoHY&sz=w1600", duration: "00:52" },

    { title: "Meghdoot cinemas (SOCIAL MEDIA)", category: "Reels",
      ratio: "9:16",
      description: "(meghdoot) Did the color grading and tried maintaining the storyline with a hook, also did masking for double appearance.",
      role: "Editor", video: "https://drive.google.com/file/d/1RJYIJBgIBkYMxc21M9ZMt9e2adAgKIL8/view?usp=sharing", thumb: "https://drive.google.com/thumbnail?id=13NLSEx7BYGu021dMYmfnDxiA0FboOkiz&sz=w1600", duration: "00:52" },

    { title: "Cinematic event glimpse (CINEMATIC)", category: "Cinematic Edits",
      ratio: "9:16",
      description: "(uniqway) Gave a flashy and rapid hook with appropriate color grading, with cinematic style.",
      role: "Editor, Colour grade", video: "https://drive.google.com/file/d/1CaEgnjYyRpL9fZNrNR61RLHH1-1IDLIU/view?usp=sharing", thumb: "https://drive.google.com/thumbnail?id=1Ldb0oANP5C1y9h27vhy5U8GiIGr3YYgR&sz=w1600", duration: "00:29" },

    { title: "Tattoo Edit (CONTENT CREATOR)", category: "Talking Head Videos",
      ratio: "9:16",
      description: "( akaash tattooes ) Added the perfect hook and with suitable graphics with hierarchial captions.",
      role: "Editor", video: "https://drive.google.com/file/d/1IGck325Y5oEN4psY-Lse4IpsDRIMH3e0/view?usp=sharing", thumb: "https://drive.google.com/thumbnail?id=1riDZTtAEFqQnUHMPJ_jpjcuWPDMyf5sV&sz=w1600", duration: "1:29" },

    { title: "Pre Wedding Film (WEDDING)", category: "Wedding Films",
      ratio: "16:9",
      description: "(pre wedding film) This was a pre wedding footage. I did the color grading, transitions, masking  maintaining the storyline.",
      role: "Editor, Colourist", video: "https://drive.google.com/file/d/1y0IgACwykrP-T1-3XVvZe8YQYGEtHSxG/view?usp=sharing", thumb: "https://drive.google.com/thumbnail?id=1X7UD7b2uOnxdUu49wPoYcW4q8Bf87xNj&sz=w1600", duration: "1:42" }
  ],
  /* The six clips on the homepage timeline. Keep six entries, in this order.
     Each popup has a picture area at the top. To fill it, put a link or file path
     in "image" (for example "images/about.jpg") or a video link in "video".
     Leave both empty and a simple decorative graphic is shown instead.
     Best image shape: portrait 9:16 (for example 1080 x 1920). */
  timeline: [
    { label: "about", image: "https://drive.google.com/thumbnail?id=1IejDRXQYvISBhssus90fQE137rzWUdNN&sz=w1600", title: "About me", text: "Hi myself Uditya , a 18 year old video editor.I started editing out of curiousity now can't watch a movie splitting it into - cinematography, storyline, pacing, color grading and composition.", chips: ["Storytelling", "Pacing", "Clean cuts"] },
    { label: "showreel", title: "Showreel", text: "Watch a quick cut of my best work.", chips: ["Best of"], action: "showreel" },
    { label: "services", image: "https://drive.google.com/thumbnail?id=186xuugy1oP_PGGZEoJtTScjAFUY1WMwq&sz=w1600", title: "What I edit", text: "I work on different types of content, from short-form social media videos to commercials, cinematic edits and talking-head videos. Each project gets its own style and approach.", chips: ["Commercials", "Talking Head Videos", "Cinematic Edits"] },
    { label: "process", image: "https://drive.google.com/thumbnail?id=1l30AcAauvU5vZJpthXN7brGBB42gaHrf&sz=w1600", title: "How we work", text: "From understanding your idea to delivering the final video, I keep the process simple and straightforward.", chips: ["Brief", "Editing", "Feedback", "Delivery"] },
    { label: "tools", image: "https://drive.google.com/thumbnail?id=1xQONi-yvgnCqn2dsnLN34hWokHx7fuFX&sz=w1600", title: "Tools", text: "The software behind my edits.", chips: ["DaVinci Resolve", "CapCut", "Pinterest", "Canva", "Higgsfield", "Claude", "Chat GPT"] },
    { label: "hello", image: "https://drive.google.com/thumbnail?id=1Tt0KyuJ7WDpydrCyqngyRJ1VpDO3szBr&sz=w1600", title: "Work with me", text: "Have a project in mind? I'm open to working with creators, businesses and brands. Let's discuss your idea and see what we can create together.", chips: ["udityapratimdas@gmail.com", "ig- @b2k.editzzz", "6002492649"], action: "contact" }
  ]
};
