"use client";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";
import { Menu, X } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="wrap nav-in">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">SK</span>
          <span>{profile.name}</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? "on" : ""}>{n}</a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-dark nav-cta">Hire me</a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className={`drawer ${open ? "open" : ""}`}>
        {nav.map((n, i) => (
          <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>
            <span className="mono">0{i + 1}</span>{n}
          </a>
        ))}
      </div>
    </header>
  );
}
