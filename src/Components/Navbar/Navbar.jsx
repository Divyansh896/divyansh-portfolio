import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Collapse } from "bootstrap";

const SCROLL_THRESHOLD = 50;
const DESKTOP_BREAKPOINT = 768;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navbarRef = useRef(null);

  useEffect(() => {
    // Compact navigation only on desktop after the visitor begins scrolling.
    const handleScroll = () =>
      setScrolled(
        window.scrollY > SCROLL_THRESHOLD &&
          window.innerWidth > DESKTOP_BREAKPOINT
      );

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const navbarCollapse = document.getElementById("navbarNav");

      if (
        navbarCollapse?.classList.contains("show") &&
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  // Close the mobile/tablet Bootstrap collapse after an internal route is selected.
  const closeMobileNavigation = () => {
    const navbarCollapse = document.getElementById("navbarNav");

    if (navbarCollapse?.classList.contains("show")) {
      Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  };

  return (
    <nav
      ref={navbarRef}
      className={`navbar navbar-expand-lg navbar-dark px-3 fixed-top ${
        scrolled ? "navbar-bg" : "navbar-transparent"
      }`}
    >
      <Link className="navbar-brand" to="/">
        Divyansh
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link
              className="nav-link text-white"
              to="/"
              onClick={closeMobileNavigation}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-white"
              to="/projects"
              onClick={closeMobileNavigation}
            >
              Projects
            </Link>
          </li>
          <li className="nav-item">
            <a
              className="nav-link text-white"
              href="https://github.com/divyansh896"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link text-white"
              href="https://www.linkedin.com/in/divyansh-divyansh-318a2a33a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li className="nav-item">
            <Link
              className="nav-link text-white"
              to="/contact"
              onClick={closeMobileNavigation}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
