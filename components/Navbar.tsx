"use client";

import { useState, useEffect, useMemo } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { collections as defaultCollections } from "@/data/collections";
import { WebTemplate } from "@/types/metadata";
import {
  getSection,
  getFieldValue,
  normalizeKey,
  formatCollectionName,
} from "@/utils/metadata";

interface NavbarProps {
  currentPage?: string;
  onNavigate?: (page: string, id?: string) => void;
  collectionTemplates?: WebTemplate[];
}

export default function Navbar({
  currentPage = "home",
  onNavigate,
  collectionTemplates = [],
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navCollections = useMemo(() => {
    if (collectionTemplates.length > 0) {
      return collectionTemplates.map((record) => {
        const key = record.metadataKey;
        const mv = record.metadataValues;
        const hoverSection = getSection(mv, "hover");
        const heroSection = getSection(mv, "hero", "collection_hero");
        const fallback = defaultCollections.find(
          (c) => normalizeKey(c.id) === normalizeKey(key)
        );

        const name =
          getFieldValue(hoverSection, "heading", "title", "name") ||
          getFieldValue(heroSection, "heading", "title", "name") ||
          fallback?.name ||
          formatCollectionName(key);

        const tagline =
          getFieldValue(hoverSection, "subtitle", "tagline", "description") ||
          getFieldValue(heroSection, "subtitle", "tagline") ||
          fallback?.tagline ||
          "";

        const hoverImage = getFieldValue(
          hoverSection,
          "image",
          "cover_image",
          "hover_image"
        );
        const hoverAlt = getFieldValue(hoverSection, "alt") || name;

        const swatchesRaw =
          getFieldValue(hoverSection, "swatches") ||
          getFieldValue(heroSection, "swatches");
        const swatches = swatchesRaw
          ? swatchesRaw.split(",").map((s) => s.trim()).filter(Boolean)
          : fallback?.swatches || ["#2B3E46", "#8F6449", "#D3C2AE", "#5B757E"];

        return {
          id: key,
          name,
          tagline,
          hoverImage,
          hoverAlt,
          swatches,
        };
      });
    }

    return defaultCollections.map((c) => ({
      id: c.id,
      name: c.name,
      tagline: c.tagline,
      hoverImage: undefined as string | undefined,
      hoverAlt: c.name,
      swatches: c.swatches,
    }));
  }, [collectionTemplates]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openDrawer = () => {
    setDrawerOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    document.body.style.overflow = "";
  };

  const handleNav = (page: string, id?: string) => {
    setDropdownOpen(false);
    closeDrawer();
    onNavigate?.(page, id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className={`hdr ${scrolled ? "sc" : ""}`}>
        <div className="hdr-bar">
          <a
            href="/"
            className="hdr-logo"
            aria-label="Premier home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("home");
            }}
          >
            <img
              src="/logo/premier-logo.png"
              alt="Premier"
              width="160"
              height="39"
            />
          </a>

          <nav className="nav" aria-label="Main">
            <a
              href="/"
              aria-current={currentPage === "home" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav("home");
              }}
            >
              Home
            </a>
            <a
              href="/about"
              aria-current={currentPage === "about" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav("about");
              }}
            >
              About us
            </a>

            <div
              className={`nav-dd ${dropdownOpen ? "open" : ""} ${
                currentPage === "collection" ? "cur" : ""
              }`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Collections
                <ChevronDown className="icon" />
              </button>

              <div className="mega">
                {navCollections.map((item) => (
                  <a
                    key={item.id}
                    href={`/collections/${encodeURIComponent(item.id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav("collection", item.id);
                    }}
                  >
                    <span
                      className="sw"
                      style={item.hoverImage ? { display: "block" } : undefined}
                    >
                      {item.hoverImage ? (
                        <img
                          src={item.hoverImage}
                          alt={item.hoverAlt}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      ) : (
                        item.swatches.map((color, idx) => (
                          <i key={idx} style={{ background: color }} />
                        ))
                      )}
                    </span>
                    <span>
                      <b>{item.name}</b>
                      <small>{item.tagline}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href="/catalogue"
              aria-current={currentPage === "catalogue" || currentPage === "catalog" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav("catalogue");
              }}
            >
              Catalogue
            </a>
            <a
              href="/contact"
              aria-current={currentPage === "contact" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav("contact");
              }}
            >
              Contact
            </a>
          </nav>

          <div className="hdr-cta">
            <button
              className="btn btn-gold"
              type="button"
              onClick={() => handleNav("contact")}
            >
              Get in touch
            </button>
          </div>

          <button
            className="menu-btn"
            id="menuBtn"
            aria-label="Open menu"
            onClick={openDrawer}
          >
            <Menu className="icon" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`drawer ${drawerOpen ? "open" : ""}`}
        id="drawer"
        role="dialog"
        aria-label="Menu"
      >
        <div className="drawer-top">
          <img src="/logo/premier-logo-white.png" alt="Premier" />
          <button className="x" aria-label="Close menu" onClick={closeDrawer}>
            <X className="icon" />
          </button>
        </div>
        <nav>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav("home");
            }}
          >
            Home
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav("about");
            }}
          >
            About us
          </a>
          <a
            href="/catalogue"
            onClick={(e) => {
              e.preventDefault();
              handleNav("catalogue");
            }}
          >
            Catalogue
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav("contact");
            }}
          >
            Contact
          </a>

          <div className="sub">
            {navCollections.map((item) => (
              <a
                key={item.id}
                href={`/collections/${encodeURIComponent(item.id)}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav("collection", item.id);
                }}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
