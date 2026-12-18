"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Wrench,
  BadgeCheck,
  Gem,
  Award,
  Palette,
  Eye,
  Play,
  X,
} from "lucide-react";
import { collections as defaultCollections } from "@/data/collections";
import HomeScrollAnimation from "@/components/HomeScrollAnimation";
import Statistics from "@/components/Statistics";
import CTA from "@/components/CTA";
import { MetadataValues, WebTemplate } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
  parseButtonValue,
  normalizeKey,
  formatCollectionName,
} from "@/utils/metadata";

interface HomeProps {
  onNavigate?: (page: string, id?: string) => void;
  collectionTemplates?: WebTemplate[];
}

export default function Home({
  onNavigate,
  collectionTemplates = [],
}: HomeProps) {
  // -----------------------------------------------------------------
  // 1. Metadata State & Fetching
  // -----------------------------------------------------------------
  const [metadata, setMetadata] = useState<MetadataValues | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      const data = await fetchMetadataTemplate("Home");
      if (isMounted && data) {
        setMetadata(data);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // SEO metadata synchronization
  useEffect(() => {
    const seoSection = metadata
      ? getSection(metadata, "seo_metadata", "seo")
      : undefined;
    const metaTitle =
      getFieldValue(seoSection, "meta_title", "title", "page_title") ||
      "Premier Laminates";
    const metaDesc =
      getFieldValue(seoSection, "meta_description", "description") ||
      "Premier makes premium laminate collections for homes and commercial spaces: Hybrid Lam, Versace 6H, Imazica, Jutex, Cork Versace, Sofitek Panels, Ubuntu and Fluted Acrylic.";

    document.title = metaTitle;

    let metaTag = document.querySelector('meta[name="description"]');
    if (!metaTag) {
      metaTag = document.createElement("meta");
      metaTag.setAttribute("name", "description");
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute("content", metaDesc);
  }, [metadata]);

  // -----------------------------------------------------------------
  // 2. Video Modal State
  // -----------------------------------------------------------------
  const [videoModal, setVideoModal] = useState<{
    open: boolean;
    src: string;
    hasError: boolean;
  }>({
    open: false,
    src: "",
    hasError: false,
  });

  const openVideo = (src: string) => {
    setVideoModal({ open: true, src, hasError: false });
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    setVideoModal({ open: false, src: "", hasError: false });
    document.body.style.overflow = "";
  };

  // -----------------------------------------------------------------
  // 4. Hero Section Data (Metadata + Fallbacks)
  // -----------------------------------------------------------------
  const heroSection = useMemo(
    () => getSection(metadata, "hero", "hero_section"),
    [metadata],
  );
  const rawHeroTitle = getFieldValue(
    heroSection,
    "hero_title",
    "title",
    "heading",
  );
  const heroWords = useMemo(() => {
    if (rawHeroTitle && rawHeroTitle.trim().length > 0) {
      const words = rawHeroTitle.trim().split(/\s+/);
      return words.map((text, idx) => ({
        text,
        isEm: idx === words.length - 1,
      }));
    }
    return [
      { text: "Luxury", isEm: false },
      { text: "comes", isEm: false },
      { text: "with", isEm: false },
      { text: "innovation", isEm: false },
      { text: "and", isEm: false },
      { text: "excellence.", isEm: true },
    ];
  }, [rawHeroTitle]);

  const heroLede =
    getFieldValue(
      heroSection,
      "hero_description",
      "description",
      "subtitle",
      "lede",
    ) ||
    "A grandeur of collection is ready to be explored with unmatched innovation for your premium residence and commercial spaces.";

  const heroBtn1 = {
    text:
      getFieldValue(heroSection, "primary_button_text") ||
      "Explore collections",
    link: "#collections",
  };
  const heroBtn2 = {
    text:
      getFieldValue(heroSection, "secondary_button_text") ||
      "Download catalogue",
    link: "catalogue",
  };

  const heroBgField = getField(
    heroSection,
    "background_images",
    "images",
    "backgrounds",
  );
  const heroBgCards = getCardJsonData<Record<string, string>>(heroBgField);

  const heroImages = useMemo(() => {
    if (heroBgCards && heroBgCards.length > 0) {
      const parsed = heroBgCards
        .filter((c) => c.image)
        .map((c) => ({ src: c.image, alt: c.alt || "" }));
      if (parsed.length > 0) {
        return [parsed[0], parsed[1] || parsed[0], parsed[2] || parsed[0]];
      }
    }
    const img1 =
      getFieldValue(heroSection, "image_1", "hero_image_1", "image") ||
      "/img/interior.jpg";
    const img2 =
      getFieldValue(heroSection, "image_2", "hero_image_2") ||
      "/img/livingroom.jpg";
    const img3 =
      getFieldValue(heroSection, "image_3", "hero_image_3") ||
      "/img/hl-cafe.jpg";
    return [
      { src: img1, alt: "" },
      { src: img2, alt: "" },
      { src: img3, alt: "" },
    ];
  }, [heroSection, heroBgCards]);

  const heroBadgesField = getField(heroSection, "badges");
  const heroBadgesData =
    getCardJsonData<Record<string, string>>(heroBadgesField);

  const heroBadges = useMemo(() => {
    if (heroBadgesData && heroBadgesData.length > 0) {
      return heroBadgesData.map((item) => item.text || "").filter(Boolean);
    }
    return [
      "Excellent Designs",
      "Reliable Quality",
      "Supportive Team",
      "Pan India Presence",
    ];
  }, [heroBadgesData]);

  // -----------------------------------------------------------------
  // 5. About Section Data (Metadata + Fallbacks)
  // -----------------------------------------------------------------
  const aboutSection = useMemo(
    () => getSection(metadata, "about", "about_section", "about_us"),
    [metadata],
  );
  const aboutEyebrow =
    getFieldValue(aboutSection, "eyebrow", "section_label", "label") ||
    "Since 1993 - A new vision.";
  const aboutHeading =
    getFieldValue(aboutSection, "heading", "title", "about_title") ||
    "Strength, style and reliability in every sheet.";
  const aboutDesc1 =
    getFieldValue(
      aboutSection,
      "description_1",
      "description",
      "paragraph_1",
    ) ||
    "At Premier, we believe every home and space deserves a foundation built on strength, style and reliability. Quality should never be compromised, no matter the budget.";
  const aboutDesc2 =
    getFieldValue(aboutSection, "description_2", "paragraph_2") ||
    "Our purpose is simple: to make high-quality, affordable materials accessible to every Indian.";
  const aboutBtn = parseButtonValue(
    getFieldValue(aboutSection, "about_button_text", "button", "cta_button"),
    "About Premier",
    "about",
  );

  const aboutCatalogueButtonText =
    getFieldValue(aboutSection, "catalogue_button_text", "catalogue_button") ||
    "View catalogue";

  const aboutCardsField = getField(
    aboutSection,
    "cards",
    "items",
    "about_cards",
  );
  const aboutCardsData =
    getCardJsonData<Record<string, string>>(aboutCardsField);

  const defaultAboutCards = useMemo(
    () => [
      {
        image: "/img/craft.jpg",
        alt: "Craftsman holding a Premier board",
        icon: "",
        title: "Strong",
        description:
          "Built for the demands of everyday use, with strength in the material and in the brand.",
      },
      {
        image: "/img/swatches.jpg",
        alt: "Premier laminate samples in marble, speckled and wood finishes",
        icon: "",
        title: "Designer",
        description: "Laminates and finishes that elevate every space.",
      },
      {
        image: "/img/team.jpg",
        alt: "Premier team member in uniform",
        icon: "",
        title: "Reliable",
        description:
          "Consistently high-quality products, and every commitment honoured.",
      },
    ],
    [],
  );

  const aboutCards = useMemo(() => {
    if (aboutCardsData && aboutCardsData.length > 0) {
      return aboutCardsData.map((item, index) => ({
        image: item.image || "/img/craft.jpg",
        alt: item.alt || `Premier ${item.title || `feature ${index + 1}`}`,
        icon: item.icon || "",
        title: item.title || item.name || `Feature ${index + 1}`,
        description: item.description || item.desc || "",
      }));
    }

    return defaultAboutCards;
  }, [aboutCardsData, defaultAboutCards]);

  // -----------------------------------------------------------------
  // 6. Collections (Exquisite Collection sequence) - Dynamic Count
  // -----------------------------------------------------------------
  const collectionsSection = useMemo(
    () =>
      getSection(
        metadata,
        "collections",
        "exquisite_collections",
        "collection_section",
      ),
    [metadata],
  );
  const collectionsHeading =
    getFieldValue(collectionsSection, "heading", "title") ||
    "Our Exquisite Collection";

  // Predefined background/color mapping for metadata values
  const COLLECTION_BACKGROUND_MAP: Record<string, string> = useMemo(
    () => ({
      green: "linear-gradient(135deg, #00754B, #003F2D)",
      blue: "linear-gradient(135deg, #1A2490, #07126E)",
      olive: "linear-gradient(135deg, #4C513A, #2B2F20)",
      teal: "linear-gradient(135deg, #1F8582, #0F5B63)",
      brown: "linear-gradient(135deg, #6B5232, #33271A)",
      red: "linear-gradient(135deg, #8E2A15, #4D1609)",
      rust: "linear-gradient(135deg, #8E2A15, #4D1609)",
      charcoal: "linear-gradient(135deg, #2C2F3B, #14161F)",
      slate: "linear-gradient(135deg, #2C2F3B, #14161F)",
      dark: "linear-gradient(135deg, #2C2F3B, #14161F)",
      beige: "linear-gradient(135deg, #8E7A68, #4A3E34)",
      cream: "linear-gradient(135deg, #8E7A68, #4A3E34)",
      warm: "linear-gradient(135deg, #9A6A58, #3B5B5F)",
    }),
    [],
  );

  const resolveBackground = (
    bgValue?: string,
    fallback = "linear-gradient(135deg, #9A6A58, #3B5B5F)",
  ): string => {
    if (!bgValue || typeof bgValue !== "string" || !bgValue.trim()) {
      return fallback;
    }
    const clean = bgValue.trim();
    const lower = clean.toLowerCase();

    // 1. Check known color map
    if (COLLECTION_BACKGROUND_MAP[lower]) {
      return COLLECTION_BACKGROUND_MAP[lower];
    }

    // 2. Check if already CSS gradient, hex, rgb, or hsl
    if (
      clean.startsWith("#") ||
      clean.startsWith("rgb") ||
      clean.startsWith("hsl") ||
      clean.includes("gradient")
    ) {
      return clean;
    }

    // 3. Check if uploaded image URL or local image path
    if (
      clean.startsWith("http://") ||
      clean.startsWith("https://") ||
      clean.startsWith("/")
    ) {
      return `url("${clean}") center / cover no-repeat`;
    }

    // 4. Fallback to using the color keyword directly (e.g. valid CSS color name)
    return clean;
  };

  const dynamicCollections = useMemo(() => {
    // Render directly from dynamic collection metadata records returned by getCollectionTemplates()
    if (collectionTemplates.length > 0) {
      return collectionTemplates
        .filter((record) => Boolean(record.metadataKey?.trim()))
        .map((record) => {
          const key = record.metadataKey.trim();
          const mv = record.metadataValues;
          const hoverSection = getSection(mv, "hover");
          const heroSection = getSection(mv, "hero", "collection_hero");

          const base = defaultCollections.find(
            (c) => normalizeKey(c.id) === normalizeKey(key),
          );

          const rawBg = getFieldValue(
            heroSection,
            "background",
            "bg_gradient",
            "gradient",
          );

          const name =
            getFieldValue(heroSection, "heading", "title", "name") ||
            getFieldValue(hoverSection, "heading", "title", "name") ||
            base?.name ||
            formatCollectionName(key);

          const tagline =
            getFieldValue(hoverSection, "subtitle", "tagline") ||
            getFieldValue(heroSection, "subtitle", "tagline") ||
            base?.tagline ||
            "";

          const description =
            getFieldValue(heroSection, "description", "lede") ||
            getFieldValue(hoverSection, "subtitle", "description") ||
            base?.description ||
            "";

          const coverImage =
            getFieldValue(heroSection, "image", "cover_image", "cover") ||
            getFieldValue(
              hoverSection,
              "image",
              "cover_image",
              "hover_image",
            ) ||
            base?.coverImage ||
            "/img/cover-hybrid-lam.jpg";

          const coverAlt =
            getFieldValue(heroSection, "alt") ||
            getFieldValue(hoverSection, "alt") ||
            `Premier ${name} collection cover`;

          return {
            id: key,
            name,
            tagline,
            description,
            coverImage,
            coverAlt,
            bgGradient: resolveBackground(
              rawBg,
              base?.bgGradient || "linear-gradient(135deg, #2B3E46, #1A242B)",
            ),
            cataloguePdf:
              getFieldValue(heroSection, "catalogue_pdf", "pdf") ||
              base?.cataloguePdf ||
              "#",
            swatches: base?.swatches || [
              "#2B3E46",
              "#8F6449",
              "#D3C2AE",
              "#5B757E",
            ],
            feats: base?.feats || [],
            aboutTitle: `About ${name}`,
            aboutParagraphs: base?.aboutParagraphs || [],
            ctaHeading: `Get the ${name} catalogue`,
            ctaDescription:
              base?.ctaDescription ||
              "See the full range as a PDF, or talk to us about samples and availability.",
            gallery: base?.gallery || [],
            href: `/collections/${encodeURIComponent(key)}`,
          };
        });
    }

    return defaultCollections;
  }, [collectionTemplates, COLLECTION_BACKGROUND_MAP]);

  // -----------------------------------------------------------------
  // 7. Latest Collections Section Data
  // -----------------------------------------------------------------
  const latestSection = useMemo(
    () => getSection(metadata, "latest_collections", "latest", "new_arrivals"),
    [metadata],
  );
  const latestHeading =
    getFieldValue(latestSection, "heading", "title") || "Latest collections";
  const latestSubtitle =
    getFieldValue(latestSection, "description", "subtitle") ||
    "Two fresh arrivals from Premier. Watch them in real spaces, then open the full collection.";

  const latestItemsField = getField(
    latestSection,
    "items",
    "collections",
    "collection_list",
    "cards",
  );
  const latestItemsData =
    getCardJsonData<Record<string, string>>(latestItemsField);

  const defaultLatestItems = useMemo(
    () => [
      {
        id: "versace-6h",
        eyebrow: "New collection",
        name: "Versace 6H",
        subtitle: "6H scratch grade",
        description:
          "100% pure virgin acrylic, 1.5 mm thick, with a 6H scratch grade.",
        image: "/img/v6h-lobby.jpg",
        video: "",
        videoLabel: "Watch the film",
        features: [
          "100% pure virgin acrylic",
          "1.5 mm thick",
          "6H scratch grade",
        ],
        collectionButtonText: "See Versace 6H",
        catalogueButtonText: "View catalogue",
        collectionId: "versace-6h",
      },
      {
        id: "imazica",
        eyebrow: "New collection",
        name: "Imazica",
        subtitle: "Beautiful walls. Long-lasting smiles.",
        description:
          "India’s first designer acrylic laminate made for kids’ spaces. A premium, long-lasting wall solution that goes beyond wallpaper.",
        image: "/img/imz-playroom.jpg",
        video: "",
        videoLabel: "Watch the film",
        features: [
          "High-gloss acrylic finish",
          "Hundreds of exciting themes",
          "4 ft × 8 ft panels",
        ],
        collectionButtonText: "See Imazica",
        catalogueButtonText: "View catalogue",
        collectionId: "imazica",
      },
    ],
    [],
  );

  const latestItems = useMemo(() => {
    if (latestItemsData && latestItemsData.length > 0) {
      return latestItemsData.map((item, index) => {
        const rawId = item.id || item.slug || `collection-${index}`;
        const matchedTemplate = collectionTemplates.find(
          (t) =>
            normalizeKey(t.metadataKey) === normalizeKey(rawId) ||
            normalizeKey(t.metadataKey) === normalizeKey(item.name),
        );
        const resolvedId = matchedTemplate?.metadataKey || rawId;

        return {
          id: resolvedId,
          eyebrow: item.eyebrow || "New collection",
          name: item.name || item.title || `Collection ${index + 1}`,
          subtitle: item.subtitle || "",
          description: item.description || item.desc || "",
          image: item.image || "",
          alt: item.alt || item.name || item.title || `Collection ${index + 1}`,
          video: item.video || "",
          videoLabel: item.video_label || item.videoLabel || "Watch the film",
          features: (item.features || item.feature || "")
            .split("\n")
            .map((feature) => feature.trim())
            .filter(Boolean),
          collectionButtonText:
            item.collection_button_text ||
            item.collectionButtonText ||
            "Explore collection",
          catalogueButtonText:
            item.catalogue_button_text ||
            item.catalogueButtonText ||
            "View catalogue",
          collectionId: resolvedId,
        };
      });
    }

    return defaultLatestItems;
  }, [latestItemsData, defaultLatestItems, collectionTemplates]);

  // -----------------------------------------------------------------
  // 8. Why Premier (6-card sequence) - Dynamic Count
  // -----------------------------------------------------------------
  const whySection = useMemo(
    () => getSection(metadata, "why_premier"),
    [metadata],
  );
  const whyEyebrow = getFieldValue(whySection, "eyebrow") || "WHY PREMIER";
  const whyHeading =
    getFieldValue(whySection, "heading") || "Why people choose Premier";
  const whySubtitle =
    getFieldValue(whySection, "description") ||
    "Six things we hold ourselves to, in every collection we make.";
  const whyButtonText =
    getFieldValue(whySection, "button_text") || "Explore collections";
  const whyCardsField = getField(whySection, "items");
  const whyCardsData = getCardJsonData<Record<string, string>>(whyCardsField);

  const defaultWhyTabs = useMemo(
    () => [
      {
        num: "01.",
        title: "Reliable",
        img: "/img/veneers.jpg",
        alt: "",
        iconImage: "",
        desc: "We deliver consistently high-quality products and honour every commitment to our customers and partners.",
        icon: <ShieldCheck className="icon" aria-hidden="true" />,
      },
      {
        num: "02.",
        title: "Modern",
        img: "/img/hl-office.jpg",
        alt: "",
        iconImage: "",
        desc: "We stay ahead of design trends and material innovations so our surfaces suit today’s homes and commercial spaces.",
        icon: <Sparkles className="icon" aria-hidden="true" />,
      },
      {
        num: "03.",
        title: "Strong",
        img: "/img/hl-kitchen.jpg",
        alt: "",
        iconImage: "",
        desc: "Built for the demands of everyday use, with strength in the material and in the brand.",
        icon: <Wrench className="icon" aria-hidden="true" />,
      },
      {
        num: "04.",
        title: "Affordable",
        img: "/img/hl-nursery.jpg",
        alt: "",
        iconImage: "",
        desc: "The right balance of cost and quality, so premium design reaches more people.",
        icon: <BadgeCheck className="icon" aria-hidden="true" />,
      },
      {
        num: "05.",
        title: "Designer",
        img: "/img/samples.jpg",
        alt: "",
        iconImage: "",
        desc: "A refined range of laminates that turns functional surfaces into design statements.",
        icon: <Gem className="icon" aria-hidden="true" />,
      },
      {
        num: "06.",
        title: "Leadership",
        img: "/img/purpose.jpg",
        alt: "",
        iconImage: "",
        desc: "We set benchmarks in Andhra Pradesh and beyond through consistent excellence.",
        icon: <Award className="icon" aria-hidden="true" />,
      },
    ],
    [],
  );

  const dynamicWhyTabs = useMemo(() => {
    if (whyCardsData && whyCardsData.length > 0) {
      const iconList = [
        <ShieldCheck key="1" className="icon" aria-hidden="true" />,
        <Sparkles key="2" className="icon" aria-hidden="true" />,
        <Wrench key="3" className="icon" aria-hidden="true" />,
        <BadgeCheck key="4" className="icon" aria-hidden="true" />,
        <Gem key="5" className="icon" aria-hidden="true" />,
        <Award key="6" className="icon" aria-hidden="true" />,
      ];

      return whyCardsData.map((item, idx) => ({
        num: item.num || `0${idx + 1}.`,
        title: item.title || item.name || `Reason ${idx + 1}`,
        img: item.img || item.image || "/img/veneers.jpg",
        alt: item.alt || "",
        iconImage: item.icon || "",
        desc: item.desc || item.description || "",
        icon: iconList[idx % iconList.length],
      }));
    }
    return defaultWhyTabs;
  }, [whyCardsData, defaultWhyTabs]);

  // -----------------------------------------------------------------
  // 9. Gallery Section Data
  // -----------------------------------------------------------------
  const gallerySection = useMemo(
    () => getSection(metadata, "gallery", "gallery_section", "spaces"),
    [metadata],
  );
  const galleryHeading =
    getFieldValue(gallerySection, "heading", "title") || "Premier in spaces";
  const gallerySubtitle =
    getFieldValue(gallerySection, "description", "subtitle") ||
    "Homes, salons, cafés and kids’ rooms finished with Premier collections.";

  const galleryImagesField = getField(
    gallerySection,
    "images",
    "items",
    "gallery_images",
    "cards",
  );
  const galleryImagesData =
    getCardJsonData<Record<string, string>>(galleryImagesField);

  const defaultGalleryImages = useMemo(
    () => [
      "/img/hl-kitchen.jpg",
      "/img/imz-playroom.jpg",
      "/img/v6h-lobby.jpg",
      "/img/hl-cafe.jpg",
      "/img/imz-mermaid.jpg",
      "/img/v6h-salon-b.jpg",
      "/img/v6h-salon-a.jpg",
      "/img/hl-nursery.jpg",
      "/img/imz-rainbow.jpg",
      "/img/hl-office.jpg",
      "/img/v6h-lobby.jpg",
      "/img/imz-playroom.jpg",
      "/img/hl-cafe.jpg",
      "/img/v6h-salon-b.jpg",
      "/img/hl-kitchen.jpg",
      "/img/imz-mermaid.jpg",
      "/img/hl-nursery.jpg",
      "/img/v6h-salon-a.jpg",
    ],
    [],
  );

  const galleryImages = useMemo(() => {
    if (galleryImagesData && galleryImagesData.length > 0) {
      return galleryImagesData
        .filter((item) => Boolean(item.image))
        .map((item) => ({
          image: item.image || "",
          alt: item.alt || "Premier interior space",
        }));
    }
    return defaultGalleryImages.map((image) => ({
      image,
      alt: "Premier interior space",
    }));
  }, [galleryImagesData, defaultGalleryImages]);

  const galleryRows = useMemo(() => {
    const rows: Array<Array<{ image: string; alt: string }>> = [[], [], []];
    galleryImages.forEach((item, index) => {
      rows[index % 3].push(item);
    });
    return rows;
  }, [galleryImages]);

  const gallerySizePresets = [
    [
      { w: 1153, h: 1153 },
      { w: 615, h: 615 },
      { w: 615, h: 439 },
      { w: 1153, h: 1153 },
      { w: 615, h: 615 },
      { w: 615, h: 439 },
    ],
    [
      { w: 615, h: 439 },
      { w: 1151, h: 1152 },
      { w: 916, h: 615 },
      { w: 1153, h: 1153 },
      { w: 615, h: 439 },
      { w: 615, h: 615 },
    ],
    [
      { w: 1153, h: 1153 },
      { w: 615, h: 439 },
      { w: 1153, h: 1153 },
      { w: 615, h: 615 },
      { w: 1151, h: 1152 },
      { w: 615, h: 439 },
    ],
  ];

  return (
    <>
      {/* Scroll-driven animation controller for Exquisite Collections and Why Premier */}
      <HomeScrollAnimation
        key={`${dynamicCollections.length}-${dynamicWhyTabs.length}`}
      />

      {/* 1. HERO SECTION */}
      <section className="hero2" id="top">
        <div className="hero2-bg" aria-hidden="true">
          <img
            src={heroImages[0].src}
            alt={heroImages[0].alt}
            fetchPriority="high"
          />
          <img src={heroImages[1].src} alt={heroImages[1].alt} />
          <img src={heroImages[2].src} alt={heroImages[2].alt} />
        </div>
        <div className="hero2-shade" />

        <div className="wrap hero2-in">
          <h1>
            {heroWords.map((word, idx) => (
              <span key={idx}>
                <span
                  className="wd"
                  style={{ "--i": idx } as React.CSSProperties}
                >
                  {word.isEm ? <em>{word.text}</em> : word.text}
                </span>
                {idx < heroWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="lede">{heroLede}</p>
          <div className="btn-row">
            <a
              className="btn btn-white"
              href={heroBtn1.link.startsWith("#") ? heroBtn1.link : undefined}
              onClick={(e) => {
                if (!heroBtn1.link.startsWith("#")) {
                  e.preventDefault();
                  onNavigate?.(heroBtn1.link);
                }
              }}
            >
              {heroBtn1.text} <ArrowRight className="icon" aria-hidden="true" />
            </a>
            <button
              className="btn btn-glass"
              type="button"
              onClick={() =>
                onNavigate?.(
                  heroBtn2.link === "#" ? "catalogue" : heroBtn2.link,
                )
              }
            >
              {heroBtn2.text}{" "}
              <span className="ci">
                <ArrowUpRight className="icon" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <ul className="hero2-badges">
          {heroBadges.map((badge, idx) => (
            <li key={idx}>{badge}</li>
          ))}
        </ul>
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="abt2 sec" id="about">
        <div className="wrap abt2-grid">
          <div className="abt2-l">
            <span className="eyebrow">{aboutEyebrow}</span>
            <h2>
              {aboutHeading.includes("reliability") ? (
                <>
                  Strength, style and <em>reliability</em> in every sheet.
                </>
              ) : (
                aboutHeading
              )}
            </h2>
            <p className="lede">{aboutDesc1}</p>
            <p className="lede">{aboutDesc2}</p>
            <div className="btn-row">
              <button
                className="btn btn-sapphire"
                type="button"
                onClick={() =>
                  onNavigate?.(aboutBtn.link === "#" ? "about" : aboutBtn.link)
                }
              >
                {aboutBtn.text}{" "}
                <ArrowRight className="icon" aria-hidden="true" />
              </button>
              <button
                className="btn btn-ghost dk"
                type="button"
                style={{ color: "var(--sapphire)" }}
                onClick={() => onNavigate?.("catalogue")}
              >
                View catalogue
              </button>
            </div>
          </div>

          <div className="abt2-cards">
            {aboutCards.map((card, index) => {
              const AboutIcon =
                [ShieldCheck, Palette, BadgeCheck][index] || ShieldCheck;

              return (
                <article className="acard" key={`${card.title}-${index}`}>
                  <img src={card.image} alt={card.alt} loading="lazy" />
                  <div className="ic">
                    {card.icon ? (
                      <img
                        src={card.icon}
                        alt={card.alt || ""}
                        style={{
                          width: "22px",
                          height: "22px",
                          objectFit: "contain",
                        }}
                      />
                    ) : (
                      <AboutIcon className="icon" aria-hidden="true" />
                    )}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION (REPEATABLE & DYNAMIC) */}
      <Statistics metadata={metadata} variant="home" />

      {/* 4. EXQUISITE COLLECTIONS (DYNAMIC COUNT SCROLL SEQUENCE) */}
      <section className="xq" id="collections">
        <div
          className="xq-track"
          style={{ "--n": dynamicCollections.length } as React.CSSProperties}
        >
          <div className="xq-pin">
            <div className="wrap">
              <div className="shead">
                <h2 className="t-l">{collectionsHeading}</h2>
              </div>

              <div
                className="stage"
                id="xq"
                aria-roledescription="carousel"
                aria-label="Premier collections"
              >
                {dynamicCollections.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`xq-bg ${idx === 0 ? "on" : ""}`}
                    style={{ background: item.bgGradient }}
                  />
                ))}

                <div className="xq-ui">
                  <div className="xq-copy">
                    {dynamicCollections.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`slide-t ${idx === 0 ? "is-active" : ""}`}
                      >
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <button
                          className="btn btn-white"
                          type="button"
                          onClick={() => onNavigate?.("collection", item.id)}
                        >
                          Explore collection{" "}
                          <ArrowRight className="icon" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="xq-covers">
                    {dynamicCollections.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`xq-cover ${idx === 0 ? "is-active" : ""}`}
                      >
                        <span className="bkw">
                          <span className="bk">
                            <img
                              src={item.coverImage}
                              alt={
                                (item as { coverAlt?: string }).coverAlt ||
                                `Premier ${item.name} collection cover`
                              }
                            />
                          </span>
                        </span>
                        <i />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="xq-dots">
                  {dynamicCollections.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={idx === 0 ? "is-active" : ""}
                      aria-label={`Show ${item.name}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LATEST COLLECTIONS SECTION */}
      <section className="lc sec" id="latest">
        <div className="wrap">
          <div className="shead">
            <h2 className="t-l">{latestHeading}</h2>
            <p className="lede">{latestSubtitle}</p>
          </div>

          {latestItems.map((item, idx) => (
            <article
              className={`lc-row ${idx % 2 === 1 ? "flip" : ""}`}
              key={item.id}
            >
              <button
                className="lc-media"
                type="button"
                aria-label={
                  item.video
                    ? `Play the ${item.name} video`
                    : `View the ${item.name} collection`
                }
                onClick={() => {
                  if (item.video) {
                    openVideo(item.video);
                  }
                }}
                disabled={!item.video}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={(item as { alt?: string }).alt || item.name}
                    loading="lazy"
                  />
                ) : (
                  <div className="lc-media-placeholder" aria-hidden="true" />
                )}

                {item.video && (
                  <span className="play">
                    <Play aria-hidden="true" fill="currentColor" />
                  </span>
                )}

                {item.video && (
                  <span className="lc-tag">
                    <span className="lc-new">New</span>
                    {item.videoLabel}
                  </span>
                )}
              </button>

              <div className="lc-copy">
                <span className="eyebrow">{item.eyebrow}</span>
                <h3>{item.name}</h3>
                {item.subtitle && <p className="sub">{item.subtitle}</p>}
                {item.description && <p className="lede">{item.description}</p>}

                {item.features.length > 0 && (
                  <ul className="lc-pills">
                    {item.features.map((feature, featureIndex) => (
                      <li key={`${item.id}-feature-${featureIndex}`}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="btn-row">
                  <button
                    className="btn btn-sapphire"
                    type="button"
                    onClick={() =>
                      onNavigate?.("collection", item.collectionId || item.id)
                    }
                  >
                    {item.collectionButtonText}{" "}
                    <ArrowRight className="icon" aria-hidden="true" />
                  </button>

                  <button
                    className="btn btn-ghost dk"
                    type="button"
                    style={{ color: "var(--sapphire)" }}
                    onClick={() => onNavigate?.("catalogue")}
                  >
                    <Eye className="icon eye" aria-hidden="true" />
                    {item.catalogueButtonText}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. WHY PREMIER SECTION (DYNAMIC COUNT SCROLL SEQUENCE) */}
      <section className="why" id="why">
        <div
          className="why-track"
          style={{ "--n": dynamicWhyTabs.length } as React.CSSProperties}
        >
          <div className="why-pin">
            <div className="wrap">
              <div className="why-head">
                <div>
                  <span className="eyebrow">{whyEyebrow}</span>
                  <h2>{whyHeading}</h2>
                </div>
                <div className="why-r">
                  <p className="lede">{whySubtitle}</p>

                  <a className="btn btn-sapphire" href="#collections">
                    {whyButtonText}
                    <ArrowRight className="icon" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="acc">
                {dynamicWhyTabs.map((tab, idx) => (
                  <div
                    key={idx}
                    className={`tab ${idx === 0 ? "on" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-expanded={idx === 0}
                  >
                    <span className="tab-num" aria-hidden="true">
                      {tab.num}
                    </span>
                    <div className="tab-img">
                      <img src={tab.img} alt={tab.alt} loading="lazy" />
                    </div>
                    <div className="tab-body">
                      <span className="tab-ic">
                        {tab.iconImage ? (
                          <img
                            src={tab.iconImage}
                            alt={tab.alt || ""}
                            style={{
                              width: "22px",
                              height: "22px",
                              objectFit: "contain",
                            }}
                          />
                        ) : (
                          tab.icon
                        )}
                      </span>
                      <h3>{tab.title}</h3>
                      <p>{tab.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY SECTION (REPEATABLE & DYNAMIC) */}
      <section className="gal3 sec" id="gallery">
        <div className="wrap">
          <div className="shead">
            <h2 className="t-l">{galleryHeading}</h2>
            <p className="lede">{gallerySubtitle}</p>
          </div>
        </div>

        <div className="g3-rows">
          {galleryRows.map((row, rowIndex) => (
            <div className="g3-row" key={`gallery-row-${rowIndex}`}>
              <div className="g3-track">
                {[...row, ...row].map((item, imageIndex) => {
                  const size =
                    gallerySizePresets[rowIndex][
                      imageIndex % gallerySizePresets[rowIndex].length
                    ];

                  return (
                    <figure key={`${rowIndex}-${imageIndex}`}>
                      <img
                        src={item.image}
                        width={size.w}
                        height={size.h}
                        alt={item.alt}
                        loading="lazy"
                      />
                    </figure>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <CTA metadata={metadata} onNavigate={onNavigate} />

      {/* Video Modal Popup */}
      <div
        className={`vmodal ${videoModal.open ? "open" : ""} ${
          videoModal.hasError || !videoModal.src ? "err" : ""
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Collection video"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeVideo();
        }}
      >
        <div className="vbox">
          <button
            className="vx"
            type="button"
            aria-label="Close video"
            onClick={closeVideo}
          >
            <X className="icon" aria-hidden="true" />
          </button>
          {videoModal.open && videoModal.src && (
            <video
              playsInline
              controls
              autoPlay
              src={videoModal.src}
              onError={() =>
                setVideoModal((prev) => ({ ...prev, hasError: true }))
              }
            />
          )}
          <div className="vmsg">
            <p>Video coming soon.</p>
          </div>
        </div>
      </div>
    </>
  );
}
