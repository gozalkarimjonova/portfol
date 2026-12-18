import { useEffect, useState } from "react";
import { useSite } from "../../context/SiteContext";
import { languages } from "../../i18n/translations";

const NAV_ITEMS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "certificates", key: "certificates" },
  { id: "ai-tools", key: "aiTools" },
  { id: "projects", key: "projects" },
  { id: "contact", key: "contact" },
];

const Header = () => {
  const { t, theme, toggleTheme, lang, setLang } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.filter((item) => item.id !== "home").map(
      (item) => item.id
    );

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
        <a
          href="#home"
          className="logo"
          onClick={(e) => scrollToSection(e, "home")}
          aria-label="Gozal Karimjonova"
        >
          <span className="logo-glow">GK</span>
          <span className="logo-status" aria-hidden="true" />
        </a>

        <nav className="nav-menu" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
              onClick={(e) => scrollToSection(e, item.id)}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="navbar-controls">
          <div className="lang-switcher">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`lang-btn ${lang === l.code ? "active" : ""}`}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === "dark" ? t.theme.light : t.theme.dark}
            aria-label="toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "active" : ""}
                onClick={(e) => scrollToSection(e, item.id)}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
