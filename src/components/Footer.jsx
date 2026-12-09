import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-7">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Sonu Ajay Singh. Built with Java Developer | Spring Boot | Hibernate | REST APIs | SQL 
</p>
        <div className="flex items-center gap-5 text-slate-400">
          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-white"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/sonu-singh-4090b9201/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white"
          >
            <FaLinkedin size={19} />
          </a>

          <Link
            to="#home"
            onClick={() =>
              document.querySelector("#home")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            aria-label="Back to top"
            className="hover:text-white"
          >
            <FaArrowUp size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}