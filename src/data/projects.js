// DATA FOR PROJECTS

// DARTPLEX
import dartplex from "../assets/images/dartplex_cinemas.png"
import dartplexPrev from "../assets/images/dartplex_presentation_preview.PNG"

// DARTFLIX
import dartflix from "../assets/images/dartflix_streaming.png"
import dartflixPrev from "../assets/images/dartflix_presentation_preview.PNG"
import dartflixcollab from "../assets/images/dartflix.jpeg"

// WEBSITE
import website from "../assets/images/website_preview.PNG"

// ITV
import itvart1 from "../assets/images/itvart1.png"
import itvart2 from "../assets/images/itvart2.png"
import itvprev1 from "../assets/images/itvprev1.png"
import itvprev2 from "../assets/images/itvprev2.png"
import itvprev3 from "../assets/images/itvprev3.png"
import itvprev4 from "../assets/images/itvprev4.png"
import itvpresent from "../assets/files/Presentasi_IntoTheVoid_New (Original).pdf"

// ICONIC
import iconiclogo from "../assets/images/iconiclogo.png"
import iconicppt from "../assets/images/iconicppt.png"
import iconicprev1 from "../assets/images/iconicprev1.png"
import iconicprev2 from "../assets/images/iconicprev2.png"
import iconicprev3 from "../assets/images/iconicprev3.png"
import iconicprev4 from "../assets/images/iconicprev4.png"
import iconicpresent from "../assets/files/Presentasi_MAP (Original).pdf"

export const projects = [
  {
    id: "pro-1",
    title: "DartPlex Cinemas",
    image: dartplex,
    images: [
        dartplex, 
        dartplexPrev
    ],
    description:
      "A cinema booking platform integrated with a real-time database using Node.js, Express, and SQL.",
    tech: ["Node.js", "JavaScript", "HTML", "CSS", "SQL", "Express", "Team Project"],
    status: "Successfully Deployed - Discontinued",
    github: "https://github.com/EL-43/DartPlex-Cinemas",
    demo: "https://dartplex-cinemas.up.railway.app/index",
    presentation: "https://canva.link/7n1lbxfgx4ggzo7",
  },
  {
    id: "pro-2",
    title: "DartFlix Streaming",
    image: dartflix,
    images: [
        dartflix, 
        dartflixPrev,
        dartflixcollab
    ],
    description:
      "A streaming platform built with HTML, CSS, and JavaScript. Using the combination of Node.js, Express, and SQL integration. The continuation and revamp of DartPlex Cinemas.",
    tech: ["Node.js", "JavaScript", "HTML", "CSS", "SQL", "Express", "Team Project"],
    status: "Successfully Deployed - Discontinued",
    github: "https://github.com/EL-43/DartFlix-Streaming",
    demo: "https://dartflix.up.railway.app/",
    presentation: "https://canva.link/o0hn1eh8vgb5pwr",
  },
  {
    id: "pro-3",
    title: "Personal Website",
    image: website,
    images: [
        website
    ],
    description:
      "A modern responsive portfolio built using React and Tailwind CSS.",
    tech: ["React", "Tailwind CSS", "Personal Project"],
    status: "Successfully Deployed",
    github: "https://github.com/fordarrenn/fordarrenn",
    demo: "#",
    presentation: "#",
  },
  {
    id: "pro-4",
    title: "IntoTheVoid Game Project",
    image: itvart1,
    images: [
        itvart1,
        itvart2,
        itvprev1,
        itvprev2,
        itvprev3,
        itvprev4
    ],
    description:
      "A game project called IntoTheVoid, made with Unity, focusing on 3D adventure and horror themes",
    tech: ["Unity", "C#", "Blender", "Animation", "Team Project"],
    status: "Successfully Released",
    github: "https://github.com/fordarrenn/IntoTheVoid",
    demo: "https://darren2umn.itch.io/intothevoid",
    presentation: itvpresent,
  },
  {
    id: "pro-5",
    title: "ICONIC Application",
    image: iconicppt,
    images: [
        iconicppt,
        iconiclogo,
        iconicprev1,
        iconicprev2,
        iconicprev3,
        iconicprev4
    ],
    description:
      "An application called ICONIC, made with Android Studio, focusing on connection and social interaction.",
    tech: ["Android Studio", "Kotlin", "Supabase", "Room Database", "Tokenized Authentication", "Team Project"],
    status: "Successfully Released",
    github: "https://github.com/fordarrenn/IconicApp",
    demo: "https://youtu.be/fbNhJC7h3WA",
    presentation: iconicpresent,
  },
];