"use client";

import { useEffect, useState, useMemo } from "react";
import { collections as defaultCollections } from "@/data/collections";
import { MetadataValues } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
  normalizeKey,
} from "@/utils/metadata";

interface FooterProps {
  onNavigate?: (page: string, id?: string) => void;
  metadata?: MetadataValues | null;
}

export default function Footer({ onNavigate, metadata: propMetadata }: FooterProps) {
  const [homeMetadata, setHomeMetadata] = useState<MetadataValues | null>(
    propMetadata || null
  );

  useEffect(() => {
    if (propMetadata?.collections || propMetadata?.cta || propMetadata?.footer) {
      setHomeMetadata(propMetadata);
      return;
    }
    // Always use Home metadata as single source of truth for Footer
    fetchMetadataTemplate("Home").then((data) => {
      if (data) setHomeMetadata(data);
    });
  }, [propMetadata]);

  const activeMetadata = propMetadata || homeMetadata;

  // 1. Dynamic Collections from Home metadata
  const collectionsSection = useMemo(
    () =>
      getSection(
        activeMetadata,
        "collections",
        "exquisite_collections",
        "collection_section"
      ),
    [activeMetadata]
  );

  const collectionsCardField = useMemo(
    () =>
      getField(
        collectionsSection,
        "items",
        "cards",
        "collections",
        "collection_list"
      ),
    [collectionsSection]
  );

  const collectionsCardData = useMemo(
    () => getCardJsonData<Record<string, string>>(collectionsCardField),
    [collectionsCardField]
  );

  const footerCollections = useMemo(() => {
    if (collectionsCardData && collectionsCardData.length > 0) {
      // Merge with default collections and append any new metadata collections
      const merged = defaultCollections.map((base) => {
        const match = collectionsCardData.find(
          (m) =>
            normalizeKey(m.id) === normalizeKey(base.id) ||
            normalizeKey(m.name) === normalizeKey(base.name)
        );
        if (match) {
          const id = match.id
            ? match.id.toLowerCase().replace(/\s+/g, "-")
            : base.id;
          return {
            id,
            name: match.name || base.name,
          };
        }
        return { id: base.id, name: base.name };
      });

      const extraItems = collectionsCardData
        .filter(
          (m) =>
            !defaultCollections.some(
              (base) =>
                normalizeKey(m.id) === normalizeKey(base.id) ||
                normalizeKey(m.name) === normalizeKey(base.name)
            )
        )
        .map((item, index) => {
          const id = item.id
            ? item.id.toLowerCase().replace(/\s+/g, "-")
            : item.name
            ? item.name.toLowerCase().replace(/\s+/g, "-")
            : `collection-extra-${index + 1}`;
          return {
            id,
            name: item.name || `Collection ${index + 1}`,
          };
        });

      return [...merged, ...extraItems];
    }
    return defaultCollections.map((c) => ({ id: c.id, name: c.name }));
  }, [collectionsCardData]);

  // 2. Metadata-driven Brand Description
  const footerSection = useMemo(
    () => getSection(activeMetadata, "footer", "footer_section"),
    [activeMetadata]
  );

  const brandDescription =
    getFieldValue(footerSection, "brand_description", "description", "brand_desc") ||
    "Premium laminates and surfaces for homes and commercial spaces. Part of the Kalpavruksh family.";

  // 3. Metadata-driven Contact Information
  const ctaSection = useMemo(
    () => getSection(activeMetadata, "cta", "cta_section"),
    [activeMetadata]
  );

  const ctaContactCardField = useMemo(
    () => getField(ctaSection, "contact_details", "contact", "details"),
    [ctaSection]
  );
  const ctaContactCardData = useMemo(
    () => getCardJsonData<Record<string, string>>(ctaContactCardField),
    [ctaContactCardField]
  );
  const ctaContact = ctaContactCardData?.[0];

  const contactPhone =
    getFieldValue(footerSection, "phone", "contact_phone") ||
    ctaContact?.phone ||
    getFieldValue(ctaSection, "phone", "contact_phone") ||
    "+91 XXXXX XXXXX";

  const contactEmail =
    getFieldValue(footerSection, "email", "contact_email") ||
    ctaContact?.email ||
    getFieldValue(ctaSection, "email", "contact_email") ||
    "Premierindia@gmail.com";

  const contactAddress =
    getFieldValue(footerSection, "address", "location") ||
    ctaContact?.address ||
    getFieldValue(ctaSection, "address", "location") ||
    "Mumbai, Maharashtra, India";

  const handleNav = (page: string, id?: string) => {
    onNavigate?.(page, id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <img
              className="lg"
              src="/logo/premier-logo-white.png"
              alt="Premier"
            />
            <p style={{ maxWidth: "32ch" }}>{brandDescription}</p>
          </div>

          <div>
            <h4>Collections</h4>
            <ul className="cols2">
              {footerCollections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/collection-${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav("collection", item.id);
                    }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav("home");
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav("about");
                  }}
                >
                  About us
                </a>
              </li>
              <li>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav("catalogue");
                  }}
                >
                  Catalogue
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav("contact");
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>{contactPhone}</li>
              <li>{contactEmail}</li>
              <li>{contactAddress}</li>
            </ul>
          </div>
        </div>

        <div className="ftr-bot">
          <span>© 2026 Premier. All rights reserved.</span>
          <span>Every layer tells a story of craftsmanship.</span>
        </div>
      </div>
    </footer>
  );
}
