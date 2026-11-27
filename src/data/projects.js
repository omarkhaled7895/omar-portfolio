import bean from "../assets/bean.jpg";
import world from "../assets/world.jpg";
import cal from "../assets/cal.jpg";

export const projects = [
  {
    id: "bean-scene",
    kind: "Cafe and restaurant website",
    title: "Bean Scene Coffee",
    description:
      "A warm, image-led coffee shop site built from a Figma design. Clear menu, strong call to action and a layout that works on phones. The kind of site that turns a scroll into an order.",
    tags: ["React", "Vite", "Figma to code", "Responsive"],
    image: bean,
    live: "https://bean-scene-coffee.vercel.app",
    code: "https://github.com/omarkhaled7895/bean-scene-coffee",
  },
  {
    id: "around-the-world",
    kind: "Data-driven web app",
    title: "Around The World",
    description:
      "Browse every country with live search, region filter and a light and dark mode switch. Shows I can work with real data and build interfaces people enjoy using.",
    tags: ["React", "API data", "Search and filter", "Dark mode"],
    image: world,
    live: "https://around-the-world-khaki-eight.vercel.app",
    code: "https://github.com/omarkhaled7895/around-the-world",
  },
  {
    id: "calorie-tracker",
    kind: "Interactive tool",
    title: "Calorie Tracker",
    description:
      "Pick a date, add, edit and review daily records. A clean example of the forms and interactive tools I can build for your customers.",
    tags: ["React", "Reusable components", "Forms"],
    image: cal,
    live: "https://calories-tracker-gray.vercel.app",
    code: "https://github.com/omarkhaled7895/Calories-tracker",
  },
];
