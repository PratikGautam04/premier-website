
"use client";

import { useEffect, useState, useMemo } from "react";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { MetadataValues } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getFieldValue,
  getCardJsonData,
  parseButtonValue,
} from "@/utils/metadata";

interface CTAProps {
  onNavigate?: (page: string, id?: string) => void;
  metadata?: MetadataValues | null;
}

export default function CTA({ onNavigate, metadata: propMetadata }: CTAProps) {
  const [homeMetadata, setHomeMetadata] = useState<MetadataValues | null>(
    propMetadata || null
  );

  useEffect(() => {
    if (propMetadata?.cta) {
      setHomeMetadata(propMetadata);
      return;
    }

    // Always fetch Home metadata as single source of truth for CTA
    fetchMetadataTemplate("Home").then((data) => {
      if (data) setHomeMetadata(data);
    });
  }, [propMetadata]);

  const activeMetadata = propMetadata?.cta ? propMetadata : homeMetadata;

  const ctaSection = useMemo(
    () => getSection(activeMetadata, "cta", "cta_section", "contact_teaser"),
    [activeMetadata]
  );

  const ctaHeading =
    getFieldValue(ctaSection, "heading", "title") ||
    "Planning a project? Talk to Premier.";

  const ctaDescription =
    getFieldValue(ctaSection, "description", "subtitle", "lede") ||
    "Tell us what you are building and we will suggest the collection, share samples and answer your questions.";

  const ctaButton = parseButtonValue(
    getFieldValue(
      ctaSection,
      "primary_button_text",
      "button",
      "cta_button",
      "button_1"
    ),
    "Send an enquiry",
    "contact"
  );

  const ctaSecondaryButton = parseButtonValue(
    getFieldValue(
      ctaSection,
      "secondary_button_text",
      "catalogue_button",
      "button_2"
    ),
    "View catalogue",
    "catalogue"
  );

  // Contact Details - Read all cards from metadata
  const contactDetailsField = getField(
    ctaSection,
    "contact_details",
    "contact",
    "details"
  );

  const contactDetailsData =
    getCardJsonData<Record<string, string>>(contactDetailsField) || [];

  // Build contact items from every card
  const contactItems = useMemo(() => {
    const items: { type: "phone" | "email" | "address"; value: string }[] = [];

    contactDetailsData.forEach((card) => {
      if (card.phone?.trim()) {
        items.push({ type: "phone", value: card.phone });
      }

      if (card.email?.trim()) {
        items.push({ type: "email", value: card.email });
      }

      if (card.address?.trim()) {
        items.push({ type: "address", value: card.address });
      }
    });

    // Use existing fallback values when a contact type is not provided
    if (!items.some((item) => item.type === "phone")) {
      items.push({
        type: "phone",
        value:
          getFieldValue(ctaSection, "phone", "contact_phone") ||
          "+91 XXXXX XXXXX",
      });
    }

    if (!items.some((item) => item.type === "email")) {
      items.push({
        type: "email",
        value:
          getFieldValue(ctaSection, "email", "contact_email") ||
          "Premierindia@gmail.com",
      });
    }

    if (!items.some((item) => item.type === "address")) {
      items.push({
        type: "address",
        value:
          getFieldValue(ctaSection, "address", "location") ||
          "Mumbai, Maharashtra, India",
      });
    }

    return items;
  }, [contactDetailsData, ctaSection]);

  return (
    <section className="cta sec-tight">
      <div className="wrap">
        <div className="cta-box">
          <div>
            <h2 className="t-l">{ctaHeading}</h2>

            <p className="lede">{ctaDescription}</p>

            <div className="btn-row" style={{ marginTop: "32px" }}>
              <a
                className="btn btn-gold"
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(
                    ctaButton.link === "#" ? "contact" : ctaButton.link
                  );
                }}
              >
                {ctaButton.text}{" "}
                <ArrowRight className="icon" aria-hidden="true" />
              </a>

              <a
                className="btn btn-ghost"
                href="/catalogue"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(
                    ctaSecondaryButton.link === "#" ||
                      ctaSecondaryButton.link === "catalog"
                      ? "catalogue"
                      : ctaSecondaryButton.link
                  );
                }}
              >
                {ctaSecondaryButton.text}
              </a>
            </div>
          </div>

          {/* Dynamic Contact Details */}
          <div className="cta-lines">
            {contactItems.map((item, index) => (
              <div key={`${item.type}-${index}`}>
                {item.type === "phone" && (
                  <Phone className="icon" aria-hidden="true" />
                )}

                {item.type === "email" && (
                  <Mail className="icon" aria-hidden="true" />
                )}

                {item.type === "address" && (
                  <MapPin className="icon" aria-hidden="true" />
                )}

                <span>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
