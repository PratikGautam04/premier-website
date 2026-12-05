"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

import Statistics from "@/components/Statistics";
import CTA from "@/components/CTA";
import { MetadataValues } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
} from "@/utils/metadata";

interface AboutProps {
  onNavigate?: (page: string, id?: string) => void;
}

// Exact 8 collection dots matching the existing UI
const DEFAULT_COLLECTION_DOTS = [
  { id: "hybrid-lam", color: "#B58773", name: "Hybrid Lam" },
  { id: "versace-6h", color: "#4C513A", name: "Versace 6H" },
  { id: "imazica", color: "#31ABA9", name: "Imazica" },
  { id: "jutex", color: "#8B6D45", name: "Jutex" },
  { id: "cork-versace", color: "#A03120", name: "Cork Versace" },
  { id: "sofitek-panels", color: "#2B2E3B", name: "Sofitek Panels" },
  { id: "ubuntu", color: "#F6E7D2", name: "Ubuntu" },
  { id: "fluted-acrylic", color: "#0A1070", name: "Fluted Acrylic" },
];

export default function About({ onNavigate }: AboutProps) {
  // 1. Metadata State & Fetching
  const [metadata, setMetadata] = useState<MetadataValues | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      const data = await fetchMetadataTemplate("About");

      if (isMounted && data) {
        setMetadata(data);
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);
  // SEO Metadata
  useEffect(() => {
    if (!metadata) return;

    const seoSection = getSection(metadata, "seo_metadata");

    const metaTitle =
      getFieldValue(seoSection, "meta_title") || "About Premier";

    const metaDescription =
      getFieldValue(seoSection, "meta_description") ||
      "Premier was born in Andhra Pradesh in 1993 and is part of the Kalpavruksh family.";

    document.title = metaTitle;

    let metaTag = document.querySelector('meta[name="description"]');

    if (!metaTag) {
      metaTag = document.createElement("meta");
      metaTag.setAttribute("name", "description");
      document.head.appendChild(metaTag);
    }

    metaTag.setAttribute("content", metaDescription);
  }, [metadata]);
  // 2. About Hero
  const heroSection = useMemo(
    () => getSection(metadata, "about_hero"),
    [metadata],
  );

  const heroImage =
    getFieldValue(heroSection, "hero_image") || "/img/hl-cafe.jpg";
  const heroAlt = getFieldValue(heroSection, "alt") || "";

  const heroTitle =
    getFieldValue(heroSection, "hero_heading") || "We make dreams come true.";

  const heroDescription =
    getFieldValue(heroSection, "hero_description") ||
    "Premier has been making strong, stylish and affordable surfaces for Indian homes since 1993.";

  const heroBtn1Text =
    getFieldValue(heroSection, "primary_button_text") || "View catalogue";

  const heroBtn2Text =
    getFieldValue(heroSection, "secondary_button_text") ||
    "Explore collections";
  // 3. About Intro
  const introSection = useMemo(
    () => getSection(metadata, "about_intro"),
    [metadata],
  );

  const introPill =
    getFieldValue(introSection, "intro_label") || "About Premier";

  const introDescription =
    getFieldValue(introSection, "intro_description") ||
    "Born in the heart of Andhra Pradesh in 1993, Premier has grown with one belief: quality should never be compromised, no matter the budget.";
  // 4. Highlights / Bento
  const highlightSection = useMemo(
    () => getSection(metadata, "highlight"),
    [metadata],
  );

  const bcardQualityText =
    getFieldValue(highlightSection, "card_1_heading") ||
    "Superior quality, contemporary design and affordability.";

  const bcardQualitySubtext =
    getFieldValue(highlightSection, "card_1_description") ||
    "Delivered consistently, backed by timely delivery and reliable supply.";

  const bcardSince =
    getFieldValue(highlightSection, "card_1_badge") || "Since 1993";

  const bcardIcon = getFieldValue(highlightSection, "card_1_icon");
  const bcardIconAlt = getFieldValue(highlightSection, "card_1_icon_alt") || "";

  const bcardTeamImage =
    getFieldValue(highlightSection, "card_2_image") || "/img/team.jpg";
  const bcardTeamAlt =
    getFieldValue(highlightSection, "card_2_alt", "alt") ||
    "Premier team member in uniform";

  const bcardTeamPill =
    getFieldValue(highlightSection, "card_2_badge") || "Born in Andhra Pradesh";

  const bcardStatBig = getFieldValue(highlightSection, "card_3_number") || "8";

  const bcardStatTitle =
    getFieldValue(highlightSection, "card_3_title") ||
    "Premium laminate collections";

  const bcardStatDesc =
    getFieldValue(highlightSection, "card_3_description") ||
    "Each with its own colours, textures and strengths.";

  // 6. What Makes Us Different
  const diffSection = useMemo(
    () => getSection(metadata, "what_makes_us_different"),
    [metadata],
  );

  const diffImage = getFieldValue(diffSection, "image") || "/img/veneers.jpg";
  const diffAlt = getFieldValue(diffSection, "alt") || "Fan of layered wood veneers";
  const diffHeading =
    getFieldValue(diffSection, "heading") || "What makes us different";
  const diffDesc =
    getFieldValue(diffSection, "description") ||
    "Premier offers a rare combination of superior quality, contemporary design and affordability.";

  // 7. Where We Are Headed
  const headedSection = useMemo(
    () => getSection(metadata, "where_we_are_headed"),
    [metadata],
  );
  const headedImage = getFieldValue(headedSection, "image") || "/img/craft.jpg";
  const headedAlt = getFieldValue(headedSection, "alt") || "Craftsman holding a Premier board";
  const headedHeading =
    getFieldValue(headedSection, "heading") || "Where we are headed";
  const headedDesc =
    getFieldValue(headedSection, "description") ||
    "Our goal is to become one of India’s most trusted and recognisable plywood and laminate brands.";

  // 8. What We Stand For
  const standSection = useMemo(
    () => getSection(metadata, "what_we_stand_for"),
    [metadata],
  );
  const standHeading =
    getFieldValue(standSection, "heading") || "What we stand for";
  const standLede =
    getFieldValue(standSection, "description") ||
    "The attributes behind every product.";
  const standField = useMemo(
    () => getField(standSection, "items"),
    [standSection],
  );
  const standCardData = useMemo(
    () => getCardJsonData<Record<string, string>>(standField),
    [standField],
  );
  const attributesData = useMemo(() => {
    if (standCardData && standCardData.length > 0) {
      return standCardData.map((item, index) => ({
        title: item.title || `Value ${index + 1}`,
        desc: item.description || "",
      }));
    }
    return [
      {
        title: "Reliable",
        desc: "A dependable brand that delivers consistently high-quality products.",
      },
      {
        title: "Modern",
        desc: "Ahead of design trends and material innovations.",
      },
      {
        title: "Strong",
        desc: "Strength in material and in brand character.",
      },
      {
        title: "Affordable",
        desc: "Premium construction and design materials for a broader segment of consumers.",
      },
      {
        title: "Pride",
        desc: "A legacy rooted in Vijayawada and pride in the communities we serve.",
      },
      {
        title: "Leadership",
        desc: "Purpose and vision, setting benchmarks in the industry.",
      },
      {
        title: "Designer",
        desc: "Laminates and finishes that elevate every space.",
      },
      {
        title: "Warm",
        desc: "Professional yet approachable, simple and solution oriented.",
      },
    ];
  }, [standCardData]);

  // 9. Quote
  const quoteSection = useMemo(() => getSection(metadata, "quote"), [metadata]);

  const quoteText =
    getFieldValue(quoteSection, "quote") ||
    "Three decades. Thousands of homes. One commitment: quality.";

  return (
    <main>
      {/* =====1. HERO======== */}
      <section className="abp-hero">
        <div className="wrap">
          <div className="abp-banner">
            <img src={heroImage} alt={heroAlt} fetchPriority="high" />

            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.("home");
                  }}
                >
                  Home
                </a>

                <span>/</span>

                <span>About us</span>
              </nav>

              <h1>{heroTitle}</h1>

              <p className="lede">{heroDescription}</p>

              <div className="btn-row">
                <a
                  className="btn btn-white"
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.("catalogue");
                  }}
                >
                  {heroBtn1Text}{" "}
                  <ArrowRight className="icon" aria-hidden="true" />
                </a>

                <a
                  className="btn btn-glass"
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.("home");
                  }}
                >
                  {heroBtn2Text}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. INTRO============ */}
         
      <section className="sec-tight">
        <div className="wrap abp-intro">
          <div>
            <span className="pill">{introPill}</span>
          </div>

          <p>{introDescription}</p>
        </div>
      </section>

      {/* ============ 3. HIGHLIGHTS / BENTO============ */}
      <section
        className="sec-tight"
        style={{
          paddingTop: 0,
        }}
      >
        <div className="wrap">
          <div className="bento">
            {/* Card 1 */}
            <div className="bcard dark">
              <span className="bic">
                {bcardIcon ? (
                  <img
                    src={bcardIcon}
                    alt={bcardIconAlt}
                    style={{ width: "24px", height: "24px", objectFit: "contain" }}
                  />
                ) : (
                  <ShieldCheck className="icon" aria-hidden="true" />
                )}
              </span>

              <p>
                {bcardQualityText} <span>{bcardQualitySubtext}</span>
              </p>

              <span className="since">{bcardSince}</span>
            </div>

            {/* Card 2 */}
            <div className="bcard photo">
              <img
                src={bcardTeamImage}
                alt={bcardTeamAlt}
                loading="lazy"
              />
              <span className="pill">{bcardTeamPill}</span>
            </div>

            {/* Card 3 */}
            <div className="bcard stat">
              <div>
                <div className="big">{bcardStatBig}</div>

                <h3>{bcardStatTitle}</h3>

                <p>{bcardStatDesc}</p>
              </div>
              <div className="dots8">
                {DEFAULT_COLLECTION_DOTS.map((item) => (
                  <a
                    key={item.id}
                    href={`/collections/${encodeURIComponent(item.id)}`}
                    style={
                      {
                        "--c": item.color,
                      } as React.CSSProperties
                    }
                    title={item.name}
                    aria-label={item.name}
                    onClick={(e) => {
                      e.preventDefault();

                      onNavigate?.("collection", item.id);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============4. STATISTICS ============ */}
      <Statistics variant="about" />

      {/* ============5. WHAT MAKES US DIFFERENT============ */}
      <section
        className="sec"
        style={{
          background: "var(--cream)",
        }}
      >
        <div className="wrap split flip">
          <div className="split-media">
            <img
              src={diffImage}
              alt={diffAlt}
              loading="lazy"
            />
          </div>
          <div className="split-copy">
            <h2 className="t-l">{diffHeading}</h2>

            <p className="lede">{diffDesc}</p>
          </div>
        </div>
      </section>
      {/* ============6. WHERE WE ARE HEADED============ */}
      <section className="sec">
        <div className="wrap split">
          <div className="split-media arch-top">
            <img
              src={headedImage}
              alt={headedAlt}
              loading="lazy"
            />
          </div>
          <div className="split-copy">
            <h2 className="t-l">{headedHeading}</h2>

            <p className="lede">{headedDesc}</p>
          </div>
        </div>
      </section>
      {/* ============7. WHAT WE STAND FOR============ */}
      <section className="sec">
        <div className="wrap">
          <div className="shead">
            <h2 className="t-l">{standHeading}</h2>

            <p className="lede">{standLede}</p>
          </div>

          <div className="attrs">
            {attributesData.map((attr, idx) => (
              <div className="attr" key={idx}>
                <h3>{attr.title}</h3>

                <p>{attr.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ============8. QUOTE============ */}
      <section className="quote sec">
        <div className="wrap">
          <p style={{ whiteSpace: "pre-line" }}>{quoteText}</p>
        </div>
      </section>
      {/* ============9. CTA============ */}
      <CTA onNavigate={onNavigate} />
    </main>
  );
}
