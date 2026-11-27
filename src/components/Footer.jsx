import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <span>
          &copy; {new Date().getFullYear()} {site.name}
        </span>
        <span>Frontend developer, {site.location}</span>
      </div>
    </footer>
  );
}
