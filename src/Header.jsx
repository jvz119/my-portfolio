import { useState, useEffect } from "react";

const links = ["home", "works", "skills", "about", "contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header>
      <div className="bar">
        <a href="#home" className="logo"><b>~/</b>yasmin</a>
        <nav>
          <ul className={open ? "open" : ""} onClick={() => setOpen(false)}>
            {links.map((l) => (
              <li key={l}>
                <a href={"#" + l} className={active === l ? "active" : ""}>{l}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <a className="hire" href="mailto:jvzmeen@gmail.com">Hire me</a>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Open menu">☰</button>
        </div>
      </div>
    </header>
  );
}