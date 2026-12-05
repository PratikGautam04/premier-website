"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Download,
  Sun,
  Gem,
  ShieldCheck,
  Sparkles,
  Layers,
  Palette,
  CheckCircle2,
  Clock,
  Home as HomeIcon,
  GraduationCap,
  Building2,
  Smile,
  X,
} from "lucide-react";
import { collections as defaultCollections, CollectionItem } from "@/data/collections";
import { MetadataValues, WebTemplate } from "@/types/metadata";
import {
  fetchAllMetadataTemplates,
  getCollectionTemplates,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
  parseButtonValue,
  normalizeKey,
  formatCollectionName,
} from "@/utils/metadata";

interface HighlightFeatItem {
  title: string;
  icon?: string;
  alt?: string;
}

interface CollectionViewData extends Omit<CollectionItem, "feats"> {
  feats: HighlightFeatItem[];
  heroAlt: string;
  heroBackgroundImage?: string;
  heroDownloadText: string;
  heroEnquiryText: string;
  highlightsHeading: string;
  aboutImage?: string;
  aboutAlt: string;
  aboutImageText: string;
  ctaImage?: string;
  ctaAlt: string;
  ctaDownloadText: string;
  ctaEnquiryText: string;
  galleryHeading: string;
  galleryDescription: string;
}

interface CollectionsProps {
  collectionId?: string;
  onNavigate?: (page: string, id?: string) => void;
  collectionTemplates?: WebTemplate[];
}
// Convert CSS custom properties string (e.g. "--s:7;--ar:7/6") into React style object
function parseFigureStyle(styleStr: string): React.CSSProperties {
  const styleObj: Record<string, string> = {};
  if (!styleStr) return styleObj;
  styleStr.split(";").forEach((part) => {
    const [key, val] = part.split(":");
    if (key && val) {
      styleObj[key.trim()] = val.trim();
    }
  });
  return styleObj as React.CSSProperties;
}
// Map each feature title to its authentic SVG/Lucide icon matching the HTML references
function renderFeatIcon(title: string) {
  const lower = title.toLowerCase();

  if (lower.includes("yellow") || lower.includes("anti yellow")) {
    return (
      <svg
        className="icon"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    );
  }

  if (
    lower.includes("pure virgin") ||
    lower.includes("premium collection") ||
    lower.includes("high-gloss") ||
    lower.includes("exquisite")
  ) {
    return (
      <svg
        className="icon"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
        <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        <path d="M2 9h20" />
      </svg>
    );
  }

  if (lower.includes("anti-scratch") || lower.includes("scratch-resistant")) {
    return (
      <svg
        className="icon"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <path d="M7 12h10" />
      </svg>
    );
  }

  if (lower.includes("quality check") || lower.includes("6h grade") || lower.includes("borer free")) {
    return (
      <svg
        className="icon"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  if (lower.includes("fade-resistant") || lower.includes("long-lasting")) {
    return <Clock className="icon" aria-hidden="true" />;
  }

  if (lower.includes("clean") || lower.includes("maintain")) {
    return <Sparkles className="icon" aria-hidden="true" />;
  }

  if (lower.includes("themes") || lower.includes("patterns") || lower.includes("geometric") || lower.includes("art")) {
    return <Palette className="icon" aria-hidden="true" />;
  }

  if (lower.includes("panel") || lower.includes("bendable") || lower.includes("ribbed") || lower.includes("texture")) {
    return <Layers className="icon" aria-hidden="true" />;
  }

  return <CheckCircle2 className="icon" aria-hidden="true" />;
}

export default function Collections({
  collectionId = "hybrid-lam",
  onNavigate,
  collectionTemplates: propCollectionTemplates,
}: CollectionsProps) {
  // 1. Metadata State & Fetching
  const [fetchedTemplates, setFetchedTemplates] = useState<WebTemplate[]>(
    propCollectionTemplates || []
  );
  const [loaded, setLoaded] = useState(
    Boolean(propCollectionTemplates && propCollectionTemplates.length > 0)
  );
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (propCollectionTemplates && propCollectionTemplates.length > 0) {
      setFetchedTemplates(propCollectionTemplates);
      setLoaded(true);
      return;
    }

    let isMounted = true;
    fetchAllMetadataTemplates().then((all) => {
      if (!isMounted) return;
      setFetchedTemplates(getCollectionTemplates(all));
      setLoaded(true);
    });
    return () => {
      isMounted = false;
    };
  }, [propCollectionTemplates]);

  const activeTemplates =
    propCollectionTemplates && propCollectionTemplates.length > 0
      ? propCollectionTemplates
      : fetchedTemplates;

  // Helper to build a CollectionViewData from a metadata record + optional fallback
  const buildCollectionItem = (
    record: WebTemplate
  ): CollectionViewData => {
    const key = record.metadataKey;
    const mv: MetadataValues = record.metadataValues || {};
    const fallback = defaultCollections.find(
      (c) => normalizeKey(c.id) === normalizeKey(key)
    );

    const hoverSection = getSection(mv, "hover");
    const heroSection = getSection(mv, "hero", "collection_hero");
    const highlightsSection = getSection(mv, "highlights", "features", "feats");
    const aboutSection = getSection(mv, "about", "about_collection");
    const ctaSection = getSection(mv, "cta", "download_teaser");
    const gallerySection = getSection(mv, "gallery", "spaces");

    const name =
      getFieldValue(heroSection, "heading", "title", "name") ||
      getFieldValue(hoverSection, "heading", "title", "name") ||
      fallback?.name ||
      formatCollectionName(key);

    const tagline =
      getFieldValue(hoverSection, "subtitle", "tagline") ||
      getFieldValue(heroSection, "subtitle", "tagline") ||
      fallback?.tagline ||
      "";

    const description =
      getFieldValue(heroSection, "description", "lede", "hero") ||
      getFieldValue(hoverSection, "description", "subtitle") ||
      fallback?.description ||
      "";

    const hoverImage = getFieldValue(
      hoverSection,
      "image",
      "cover_image",
      "hover_image"
    );

    const coverImage =
      getFieldValue(heroSection, "image", "cover_image", "cover") ||
      hoverImage ||
      fallback?.coverImage ||
      "/img/cover-hybrid-lam.jpg";

    const heroAlt =
      getFieldValue(heroSection, "alt") ||
      getFieldValue(hoverSection, "alt") ||
      `Premier ${name} collection cover`;

    const rawHeroBackground = getFieldValue(
      heroSection,
      "background",
      "bg_gradient",
      "gradient"
    );
    const isHeroBgGradient = Boolean(
      rawHeroBackground &&
        (rawHeroBackground.includes("gradient") ||
          rawHeroBackground.startsWith("#") ||
          rawHeroBackground.startsWith("rgb") ||
          rawHeroBackground.startsWith("hsl"))
    );
    const heroBackgroundImage =
      rawHeroBackground && !isHeroBgGradient ? rawHeroBackground : undefined;

    const bgGradient =
      (isHeroBgGradient ? rawHeroBackground : undefined) ||
      fallback?.bgGradient ||
      "linear-gradient(135deg, #2B3E46, #1A242B)";

    const cataloguePdf =
      getFieldValue(heroSection, "catalogue_pdf", "pdf") ||
      getFieldValue(ctaSection, "catalogue_pdf", "pdf") ||
      fallback?.cataloguePdf ||
      "#";

    const heroDownloadText = parseButtonValue(
      getFieldValue(heroSection, "download_button_text", "download_button"),
      "Download catalogue"
    ).text;

    const heroEnquiryText = parseButtonValue(
      getFieldValue(heroSection, "enquiry_button_text", "enquiry_button"),
      `Enquire about ${name}`
    ).text;

    // Highlights / features
    const highlightsHeading =
      getFieldValue(highlightsSection, "heading", "title") ||
      (normalizeKey(key) === "imazica" ? "Why choose Imazica" : "Highlights");

    const featsField = getField(highlightsSection, "items", "features", "highlights", "cards");
    const featsCards = getCardJsonData<Record<string, string>>(featsField);
    const featsText = getFieldValue(highlightsSection, "features", "highlights", "items");
    let feats: HighlightFeatItem[] = (fallback?.feats || []).map((title) => ({ title }));
    if (featsCards.length > 0) {
      feats = featsCards
        .map((f) => ({
          title: f.title || f.name || f.feature || f.text || "",
          icon: f.icon || undefined,
          alt: f.alt || "",
        }))
        .filter((f) => Boolean(f.title));
    } else if (featsText) {
      feats = featsText
        .split(/\r?\n|,/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((title) => ({ title }));
    }

    // About section
    const aboutTitle =
      getFieldValue(aboutSection, "heading", "title") ||
      fallback?.aboutTitle ||
      `About ${name}`;

    const aboutDescRaw = getFieldValue(aboutSection, "description", "paragraphs", "body");
    const aboutParagraphs = aboutDescRaw
      ? aboutDescRaw.split(/\r?\n\r?\n|\r?\n/).map((s) => s.trim()).filter(Boolean)
      : fallback?.aboutParagraphs || (description ? [description] : []);

    const aboutImage = getFieldValue(aboutSection, "image", "about_image");
    const aboutImageText =
      getFieldValue(aboutSection, "image_text", "swatch_text", "tagline") ||
      fallback?.swText ||
      tagline;
    const aboutAlt =
      getFieldValue(aboutSection, "alt") ||
      aboutImageText ||
      aboutTitle ||
      name;

    // CTA section
    const ctaImage = getFieldValue(ctaSection, "image", "cta_image");
    const ctaAlt = getFieldValue(ctaSection, "alt") || "";

    const ctaHeading =
      getFieldValue(ctaSection, "heading", "title") ||
      fallback?.ctaHeading ||
      `Get the ${name} catalogue`;

    const ctaDescription =
      getFieldValue(ctaSection, "description", "subtitle") ||
      fallback?.ctaDescription ||
      "See the full range as a PDF, or talk to us about samples and availability.";

    const ctaDownloadText = parseButtonValue(
      getFieldValue(ctaSection, "download_button_text", "download_button"),
      "Download PDF"
    ).text;

    const ctaEnquiryText = parseButtonValue(
      getFieldValue(ctaSection, "enquiry_button_text", "enquiry_button"),
      "Send an enquiry"
    ).text;

    // Gallery section
    const galleryHeading =
      getFieldValue(gallerySection, "heading", "title") || "See it in spaces";

    const galleryDescription =
      getFieldValue(gallerySection, "description", "subtitle") ||
      `Spaces finished with ${name}, from the Premier catalogue.`;

    const galleryField = getField(gallerySection, "items", "images", "cards");
    const galleryCards = getCardJsonData<Record<string, string>>(galleryField);
    const gallery =
      galleryCards.length > 0
        ? galleryCards
            .filter((g) => g.image || g.src)
            .map((g, idx) => ({
              style: idx % 4 === 0 || idx % 4 === 3 ? "--s:7;--ar:7/6" : "--s:5;--ar:5/6",
              src: g.image || g.src,
              alt: g.alt || `${name} interior space`,
            }))
        : fallback?.gallery || [];

    return {
      id: key,
      name,
      tagline,
      description,
      coverImage,
      heroAlt,
      bgGradient,
      heroBackgroundImage,
      swatches: fallback?.swatches || ["#2B3E46", "#8F6449", "#D3C2AE", "#5B757E"],
      swText: aboutImageText,
      href: `/collections/${encodeURIComponent(key)}`,
      cataloguePdf,
      heroDownloadText,
      heroEnquiryText,
      highlightsHeading,
      feats,
      aboutTitle,
      aboutParagraphs,
      aboutImage,
      aboutAlt,
      aboutImageText,
      ctaImage,
      ctaAlt,
      ctaHeading,
      ctaDescription,
      ctaDownloadText,
      ctaEnquiryText,
      galleryHeading,
      galleryDescription,
      gallery,
    };
  };

  // 2. Active Collection Data Resolution by metadataKey
  const cleanId = (collectionId || "hybrid-lam")
    .replace(/^collections\//, "")
    .replace(/^collection-/, "");

  const matchedTemplate = useMemo(
    () =>
      activeTemplates.find(
        (item) => normalizeKey(item.metadataKey) === normalizeKey(cleanId)
      ),
    [activeTemplates, cleanId]
  );

  const fallbackMatch = useMemo(
    () =>
      defaultCollections.find(
        (c) => normalizeKey(c.id) === normalizeKey(cleanId)
      ),
    [cleanId]
  );

  const isMissingCollection =
    loaded &&
    activeTemplates.length > 0 &&
    !matchedTemplate &&
    !fallbackMatch;

  const current: CollectionViewData = useMemo(() => {
    if (matchedTemplate) {
      return buildCollectionItem(matchedTemplate);
    }
    const base = fallbackMatch || defaultCollections[0];
    return {
      ...base,
      feats: base.feats.map((title) => ({ title })),
      heroAlt: `Premier ${base.name} collection cover`,
      heroDownloadText: "Download catalogue",
      heroEnquiryText: `Enquire about ${base.name}`,
      highlightsHeading: base.id === "imazica" ? "Why choose Imazica" : "Highlights",
      aboutImage: undefined,
      aboutAlt: base.swText || base.aboutTitle || base.name,
      aboutImageText: base.swText || base.tagline,
      ctaImage: undefined,
      ctaAlt: "",
      ctaDownloadText: "Download PDF",
      ctaEnquiryText: "Send an enquiry",
      galleryHeading: "See it in spaces",
      galleryDescription: `Spaces finished with ${base.name}, from the Premier catalogue.`,
    };
  }, [matchedTemplate, fallbackMatch]);

  // Other Collections using dynamic records + hover metadata
  const otherCollections = useMemo(() => {
    if (activeTemplates.length > 0) {
      return activeTemplates
        .filter((item) => normalizeKey(item.metadataKey) !== normalizeKey(current.id))
        .map((record) => {
          const mv = record.metadataValues || {};
          const hoverSection = getSection(mv, "hover");
          const heroSection = getSection(mv, "hero", "collection_hero");
          const fallback = defaultCollections.find(
            (c) => normalizeKey(c.id) === normalizeKey(record.metadataKey)
          );

          const name =
            getFieldValue(hoverSection, "heading", "title", "name") ||
            getFieldValue(heroSection, "heading", "title", "name") ||
            fallback?.name ||
            formatCollectionName(record.metadataKey);

          const coverImage =
            getFieldValue(hoverSection, "image", "cover_image", "hover_image") ||
            getFieldValue(heroSection, "image", "cover_image") ||
            fallback?.coverImage ||
            "/img/cover-hybrid-lam.jpg";

          const alt =
            getFieldValue(hoverSection, "alt") ||
            getFieldValue(heroSection, "alt") ||
            name;

          return {
            id: record.metadataKey,
            name,
            coverImage,
            alt,
          };
        });
    }

    return defaultCollections
      .filter((c) => c.id !== current.id)
      .map((c) => ({ id: c.id, name: c.name, coverImage: c.coverImage, alt: c.name }));
  }, [activeTemplates, current.id]);

  // 3. Dynamic SEO Title & Meta Description
  useEffect(() => {
    if (isMissingCollection) {
      document.title = "Collection Not Found | Premier";
      return;
    }

    const seoSection = matchedTemplate
      ? getSection(matchedTemplate.metadataValues, "seo_metadata")
      : undefined;
    const metaTitle =
      getFieldValue(seoSection, "meta_title") ||
      `Premier ${current.name} | Premier`;
    const metaDesc =
      getFieldValue(seoSection, "meta_description") || current.description;

    document.title = metaTitle;

    let metaTag = document.querySelector('meta[name="description"]');
    if (!metaTag) {
      metaTag = document.createElement("meta");
      metaTag.setAttribute("name", "description");
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute("content", metaDesc);
  }, [current, matchedTemplate, isMissingCollection]);

  if (isMissingCollection) {
    return (
      <main>
        <section className="sec" style={{ paddingTop: "140px", paddingBottom: "100px", textAlign: "center" }}>
          <div className="wrap">
            <h1 className="t-xl">Collection not found</h1>
            <p className="lede" style={{ margin: "16px auto 32px", maxWidth: "52ch" }}>
              The collection you are looking for does not exist or may have been moved.
            </p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <a
                className="btn btn-sapphire"
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("home");
                }}
              >
                Back to Home
              </a>
              <a
                className="btn btn-ghost dk"
                href="/catalogue"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("catalogue");
                }}
              >
                View Catalogue
              </a>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      {/* ============================================================
          1. COLLECTION HERO
      ============================================================ */}
      <section className="chero">
        <div
          className="chero-bg"
          style={
            current.heroBackgroundImage
              ? {
                  backgroundImage: `url("${current.heroBackgroundImage}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }
              : { background: current.bgGradient }
          }
        />
        <div className="wrap">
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
            <a
              href="/catalogue"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("catalogue");
              }}
            >
              Collections
            </a>
            <span>/</span>
            <span>{current.name}</span>
          </nav>

          <div className="chero-grid">
            <div>
              <h1 className="t-xl">{current.name}</h1>
              <p className="lede">{current.description}</p>
              <div className="btn-row">
                <a
                  className="btn btn-white"
                  href={current.cataloguePdf || "#"}
                  download
                >
                  <Download className="icon" aria-hidden="true" />
                  {current.heroDownloadText}
                </a>
                <a
                  className="btn btn-ghost"
                  href={`/contact?c=${current.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.("contact", current.id);
                  }}
                >
                  {current.heroEnquiryText}
                </a>
              </div>
            </div>

            <div className="chero-art">
              <span className="bkw">
                <span className="bk">
                  <img
                    src={current.coverImage}
                    alt={current.heroAlt}
                    fetchPriority="high"
                  />
                </span>
              </span>
              <i />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. HIGHLIGHTS
      ============================================================ */}
      {current.feats.length > 0 && (
        <section className="sec-tight">
          <div className="wrap">
            <div className="shead">
              <h2 className="t-l">{current.highlightsHeading}</h2>
              {current.tagline && <p className="lede">{current.tagline}</p>}
            </div>

            <div
              className={`feats ${current.feats.length > 3 ? "six" : ""}`}
              style={
                {
                  "--n": current.feats.length > 3 ? 3 : current.feats.length,
                } as React.CSSProperties
              }
            >
              {current.feats.map((feat, idx) => (
                <div className="feat" key={idx}>
                  {feat.icon ? (
                    <img
                      src={feat.icon}
                      alt={feat.alt || ""}
                      className="icon"
                      style={{ objectFit: "contain" }}
                    />
                  ) : (
                    renderFeatIcon(feat.title)
                  )}
                  <h3>{feat.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          3. ABOUT COLLECTION
      ============================================================ */}
      <section className="sec" style={{ background: "var(--cream)" }}>
        <div className="wrap split">
          <div className="split-copy">
            <h2 className="t-l">{current.aboutTitle || `About ${current.name}`}</h2>
            {current.aboutParagraphs.map((para, idx) => (
              <p className="lede" key={idx}>
                {para}
              </p>
            ))}
          </div>

          <div className="split-media">
            {current.id === "imazica" ? (
              <button
                className="lc-media"
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label="Play the Imazica video"
              >
                <img
                  src="/img/imz-playroom.jpg"
                  alt="A bright kids’ play room with printed wall panels"
                  loading="lazy"
                />
                <span className="play">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.04-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z" />
                  </svg>
                </span>
                <span className="lc-tag">
                  <span className="lc-new">Video</span>
                  Design that comes alive
                </span>
              </button>
            ) : current.aboutImage ? (
              <div className="swblock" style={{ display: "block" }}>
                <img
                  src={current.aboutImage}
                  alt={current.aboutAlt}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                {current.aboutImageText && <span>{current.aboutImageText}</span>}
              </div>
            ) : (
              <div className="swblock">
                {current.swatches.map((color, idx) => (
                  <i key={idx} style={{ background: color }} />
                ))}
                <span>{current.aboutImageText}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          3.5. SPECIAL SECTION FOR IMAZICA (Themes & Uses)
      ============================================================ */}
      {current.id === "imazica" && (
        <section className="sec">
          <div className="wrap">
            <div className="shead">
              <h2 className="t-l">Hundreds of exciting themes</h2>
              <p className="lede">
                From beloved cartoon characters to space adventures, the collection is made to inspire creativity, learning and happiness in every child.
              </p>
            </div>

            <div className="themes">
              <span style={{ background: "#34ACAA" }}>Cartoon characters</span>
              <span style={{ background: "#EE3B7D" }}>Superheroes</span>
              <span style={{ background: "#F37332" }}>Space adventures</span>
              <span style={{ background: "#7C9A1F" }}>Animals</span>
              <span style={{ background: "#34ACAA" }}>Sports</span>
              <span style={{ background: "#EE3B7D" }}>Gaming</span>
              <span style={{ background: "#F37332" }}>Educational themes</span>
              <span style={{ background: "#7C9A1F" }}>Fantasy worlds</span>
            </div>

            <div className="uses">
              <div>
                <HomeIcon className="icon" aria-hidden="true" />
                Homes
              </div>
              <div>
                <GraduationCap className="icon" aria-hidden="true" />
                Schools
              </div>
              <div>
                <Building2 className="icon" aria-hidden="true" />
                Hospitals / Clinics
              </div>
              <div>
                <Smile className="icon" aria-hidden="true" />
                Play Areas
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          4. DOWNLOAD TEASER / CTA
      ============================================================ */}
      <section className="sec-tight">
        <div className="wrap">
          <div
            className={`cta-box ${current.ctaImage ? "has-img" : ""}`}
            style={{ background: current.bgGradient }}
          >
            {current.ctaImage && (
              <img
                src={current.ctaImage}
                alt={current.ctaAlt}
                className="cta-box-img"
                loading="lazy"
              />
            )}
            <div>
              <h2 className="t-l">{current.ctaHeading || `Get the ${current.name} catalogue`}</h2>
              <p className="lede">
                {current.ctaDescription ||
                  "See the full range as a PDF, or talk to us about samples and availability."}
              </p>
            </div>

            <div className="btn-row">
              <a
                className="btn btn-white"
                href={current.cataloguePdf || "#"}
                download
              >
                <Download className="icon" aria-hidden="true" />
                {current.ctaDownloadText}
              </a>
              <a
                className="btn btn-ghost"
                href={`/contact?c=${current.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("contact", current.id);
                }}
              >
                {current.ctaEnquiryText}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. SEE IT IN SPACES (GALLERY)
      ============================================================ */}
      {current.gallery && current.gallery.length > 0 && (
        <section className="sec-tight">
          <div className="wrap">
            <div className="shead">
              <h2 className="t-l">{current.galleryHeading}</h2>
              <p className="lede">{current.galleryDescription}</p>
            </div>

            <div className="gal">
              {current.gallery.map((img, idx) => (
                <figure key={idx} style={parseFigureStyle(img.style)}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          6. OTHER COLLECTIONS
      ============================================================ */}
      {otherCollections.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="shead">
              <h2 className="t-l">Other collections</h2>
            </div>

            <div className="others">
              {otherCollections.map((c) => (
                <a
                  href={`/collections/${encodeURIComponent(c.id)}`}
                  key={c.id}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.("collection", c.id);
                  }}
                >
                  <div className="o">
                    <span className="bkw">
                      <span className="bk">
                        <img src={c.coverImage} alt={c.alt} loading="lazy" />
                      </span>
                    </span>
                  </div>
                  <b>{c.name}</b>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          7. VIDEO MODAL (for collections with video like Imazica)
      ============================================================ */}
      {videoOpen && (
        <div
          className="vmodal show"
          role="dialog"
          aria-label="Video player"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="vmodal-box"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "900px",
              width: "90%",
              margin: "auto",
              background: "#000",
              borderRadius: "16px",
              overflow: "hidden",
            }}
          >
            <button
              className="vmodal-x"
              type="button"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                zIndex: 10,
                background: "rgba(0,0,0,0.6)",
                border: "none",
                borderRadius: "50%",
                color: "#fff",
                width: "40px",
                height: "40px",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X className="icon" />
            </button>
            <video
              src="https://utkarshsite.blob.core.windows.net/premier-website/ecom-videos%2F8ef20f51679f4e169b77b5fff7dd96c6.mp4"
              controls
              autoPlay
              style={{ width: "100%", display: "block" }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
