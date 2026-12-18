"use client";

import { useEffect, useState, useMemo } from "react";
import { collections as defaultCollections } from "@/data/collections";
import { MetadataValues, WebTemplate } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  fetchAllMetadataTemplates,
  getCollectionTemplates,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
  normalizeKey,
  formatCollectionName,
} from "@/utils/metadata";

interface FooterProps {
  onNavigate?: (page: string, id?: string) => void;
  metadata?: MetadataValues | null;
  collectionTemplates?: WebTemplate[];
}

export default function Footer({
  onNavigate,
  metadata: propMetadata,
  collectionTemplates: propCollectionTemplates,
}: FooterProps) {
  const [homeMetadata, setHomeMetadata] = useState<MetadataValues | null>(
    propMetadata || null,
  );
  const [fetchedCollectionTemplates, setFetchedCollectionTemplates] = useState<
    WebTemplate[]
  >(propCollectionTemplates || []);

  useEffect(() => {
    if (
      propMetadata?.collections ||
      propMetadata?.cta ||
      propMetadata?.footer
    ) {
      setHomeMetadata(propMetadata);
    } else {
      fetchMetadataTemplate("Home").then((data) => {
        if (data) setHomeMetadata(data);
      });
    }
  }, [propMetadata]);

  useEffect(() => {
    if (propCollectionTemplates && propCollectionTemplates.length > 0) {
      setFetchedCollectionTemplates(propCollectionTemplates);
      return;
    }
    fetchAllMetadataTemplates().then((all) => {
      const cols = getCollectionTemplates(all);
      if (cols.length > 0) setFetchedCollectionTemplates(cols);
    });
  }, [propCollectionTemplates]);

  const activeMetadata = propMetadata || homeMetadata;
  const activeCollectionTemplates =
    propCollectionTemplates && propCollectionTemplates.length > 0
      ? propCollectionTemplates
      : fetchedCollectionTemplates;

  // 1. Dynamic Collections from Collection Metadata Records (metadataKey)
  const footerCollections = useMemo(() => {
    if (activeCollectionTemplates.length > 0) {
      return activeCollectionTemplates.map((record) => {
        const key = record.metadataKey;
        const mv = record.metadataValues;
        const hoverSection = getSection(mv, "hover");
        const heroSection = getSection(mv, "hero", "collection_hero");
        const fallback = defaultCollections.find(
          (c) => normalizeKey(c.id) === normalizeKey(key),
        );
        const name =
          getFieldValue(hoverSection, "heading", "title", "name") ||
          getFieldValue(heroSection, "heading", "title", "name") ||
          fallback?.name ||
          formatCollectionName(key);

        return {
          id: key,
          name,
        };
      });
    }
    return defaultCollections.map((c) => ({ id: c.id, name: c.name }));
  }, [activeCollectionTemplates]);

  // 2. Metadata-driven Brand Description
  const footerSection = useMemo(
    () => getSection(activeMetadata, "footer", "footer_section"),
    [activeMetadata],
  );

  const brandDescription =
    getFieldValue(
      footerSection,
      "brand_description",
      "description",
      "brand_desc",
    ) ||
    "Premium laminates and surfaces for homes and commercial spaces. Part of the Kalpavruksh family.";

  // 3. Metadata-driven Contact Information
  const ctaSection = useMemo(
    () => getSection(activeMetadata, "cta", "cta_section"),
    [activeMetadata],
  );

  const ctaContactCardField = useMemo(
    () => getField(ctaSection, "contact_details", "contact", "details"),
    [ctaSection],
  );
  const ctaContactCardData = useMemo(
    () => getCardJsonData<Record<string, string>>(ctaContactCardField),
    [ctaContactCardField],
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
                    href={`/collections/${encodeURIComponent(item.id)}`}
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

          <div className="flex items-center gap-2">
            <span>Managed by</span>
            <img
              src="/logo/salesUpp-logo.png"
              alt="SalesUpp"
              className="h-7 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
