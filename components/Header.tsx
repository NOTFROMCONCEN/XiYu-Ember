"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DANGANLIB_URL } from "@/lib/constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 滚动吸顶态：超过 40px 后收紧头部
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "首页" },
    { href: "/explore", label: "走进绛洢" },
    { href: "/about", label: "关于" },
    { href: DANGANLIB_URL, label: "档案馆", special: true, external: true },
  ];

  return (
    <header className={scrolled ? "is-scrolled" : ""}>
      <div className="logo">
        绛洢 <span className="ember-text">Jin_</span>
      </div>
      <nav className={`nav-links ${menuOpen ? "active" : ""}`} id="main-nav">
        {navLinks.map((link) =>
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              className={link.special ? "special-link" : ""}
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className={link.special ? "special-link" : ""}
            >
              {link.label}
            </Link>
          )
        )}
      </nav>
      <button
        type="button"
        className="menu-toggle"
        id="menu-toggle"
        aria-label="切换导航菜单"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <style jsx>{`
        header {
          transition: padding 0.35s ease, background-color 0.35s ease,
            box-shadow 0.35s ease;
        }
        header.is-scrolled {
          padding-top: 12px;
          padding-bottom: 12px;
          background: rgba(8, 5, 3, 0.94);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
        }
        header :global(.logo) {
          transition: transform 0.35s ease;
        }
        header.is-scrolled :global(.logo) {
          transform: scale(0.92);
        }
        header::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(232, 182, 76, 0.4),
            transparent
          );
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        header.is-scrolled::after {
          opacity: 1;
        }
        .menu-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 5px;
          background: none;
          border: none;
          padding: 4px;
        }
        .bar {
          display: block;
          width: 25px;
          height: 3px;
          background: #bdaa97;
          border-radius: 3px;
          transition: 0.3s;
        }
        @media (max-width: 768px) {
          .menu-toggle {
            display: flex;
          }
          .nav-links {
            display: none;
            position: absolute;
            top: 70px;
            right: 5%;
            background: rgba(20, 14, 9, 0.96);
            flex-direction: column;
            padding: 20px;
            border-radius: 12px;
            border: 1px solid rgba(232, 182, 76, 0.2);
            backdrop-filter: blur(10px);
          }
          .nav-links.active {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
