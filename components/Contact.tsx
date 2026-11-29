"use client";

import { useEffect, useMemo, useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { MetadataValues, MetadataField } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getFieldValue,
} from "@/utils/metadata";

interface ContactProps {
  onNavigate?: (page: string, id?: string) => void;
  initialCollection?: string;
}

function getDropdownOptions(field?: MetadataField): string[] {
  if (!field) return [];

  // cardJson array
  if (Array.isArray(field.cardJson)) {
    return field.cardJson
      .map((item: any) => {
        if (Array.isArray(item?.fields)) {
          const optionField = item.fields.find(
            (subField: any) => subField?.keyName?.toLowerCase() === "option",
          );

          return optionField?.response
            ? String(optionField.response).trim()
            : "";
        }
        return item?.option ? String(item.option).trim() : "";
      })
      .filter(Boolean);
  }
  // cardJson JSON string
  if (typeof field.cardJson === "string" && field.cardJson.trim()) {
    try {
      const parsed = JSON.parse(field.cardJson);

      if (Array.isArray(parsed)) {
        return parsed
          .map((item: any) => {
            if (Array.isArray(item?.fields)) {
              const optionField = item.fields.find(
                (subField: any) =>
                  subField?.keyName?.toLowerCase() === "option",
              );

              return optionField?.response
                ? String(optionField.response).trim()
                : "";
            }

            return item?.option ? String(item.option).trim() : "";
          })
          .filter(Boolean);
      }
    } catch {
      // Continue with response
    }
  }
  // response
  if (typeof field.response === "string" && field.response.trim()) {
    const response = field.response.trim();

    // JSON array
    try {
      const parsed = JSON.parse(response);

      if (Array.isArray(parsed)) {
        return parsed
          .map((item: any) => {
            if (typeof item === "string") {
              return item.trim();
            }

            return item?.option ? String(item.option).trim() : "";
          })
          .filter(Boolean);
      }
    } catch {
      // Not JSON
    }

    // Comma-separated
    if (response.includes(",")) {
      return response
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    // Line-separated
    if (response.includes("\n")) {
      return response
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [response];
  }

  return [];
}

export default function Contact({
  onNavigate,
  initialCollection = "",
}: ContactProps) {
  // ---------------------------------------------------------
  // Metadata
  // ---------------------------------------------------------
  const [metadata, setMetadata] = useState<MetadataValues | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      const data = await fetchMetadataTemplate();

      if (isMounted && data) {setMetadata(data);
      }
    }
    loadData();

    return () => {
      isMounted = false;
    };
  }, []);
  useEffect(() => {
    if (!metadata) return;

    const seoSection = getSection(
      metadata,
      "seo_metadata",
      "seo",
      "contact_seo",
    );
    const metaTitle =
      getFieldValue(seoSection, "meta_title", "title", "contact_title") ||
      "Contact Premier";
    const metaDescription =
      getFieldValue(seoSection, "meta_description", "description") ||
      "Reach out to Premier for samples, dealer inquiries, product questions, or project consultations.";

    document.title = metaTitle;

    let descriptionTag = document.querySelector(
      'meta[name="description"]',
    ) as HTMLMetaElement | null;

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");

      descriptionTag.setAttribute("name", "description");

      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute("content", metaDescription);
  }, [metadata]);

  const heroSection = useMemo(
    () => getSection(metadata, "contact_hero"),
    [metadata],
  );

  const infoSection = useMemo(
    () => getSection(metadata, "contact_info"),
    [metadata],
  );

  const formSection = useMemo(
    () => getSection(metadata, "contact_form"),
    [metadata],
  );

  const heroTitle =
    getFieldValue(heroSection, "hero_heading") ||
    "Let’s talk about your space.";

  const infoHeading =
    getFieldValue(infoSection, "info_heading") || "We reply to every enquiry.";

  const infoLede =
    getFieldValue(infoSection, "info_description") ||
    "Tell us what you are building. We will suggest a collection and arrange samples.";

  const contactPhone = getFieldValue(infoSection, "phone") || "+91 XXXXX XXXXX";

  const contactEmail =
    getFieldValue(infoSection, "email") || "Premierindia@gmail.com";

  const contactAddress =
    getFieldValue(infoSection, "address") || "Mumbai, Maharashtra, India";

  const contactHours =
    getFieldValue(infoSection, "hours") || "Mon to Sat, 9:30 am to 6:30 pm";

  const fullNameLabel =
    getFieldValue(formSection, "full_name_label") || "Full name";

  const phoneLabel = getFieldValue(formSection, "phone_label") || "Phone";

  const emailLabel = getFieldValue(formSection, "email_label") || "Email";

  const cityLabel = getFieldValue(formSection, "city_label") || "City";

  const userTypeLabel =
    getFieldValue(formSection, "user_type_label") || "I am a";

  const collectionLabel =
    getFieldValue(formSection, "collection_label") || "Collection of interest";

  const messageLabel = getFieldValue(formSection, "message_label") || "Message";

  const submitButtonText =
    getFieldValue(formSection, "submit_button_text") || "Send enquiry";

  const userTypeOptions = useMemo(() => {
    const field = getField(formSection, "user_type_options");

    return getDropdownOptions(field);
  }, [formSection]);

  const collectionOptions = useMemo(() => {
    const field = getField(formSection, "collection_options");

    return getDropdownOptions(field);
  }, [formSection]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    role: "Homeowner",
    collection: initialCollection,
    message: "",
  });

  useEffect(() => {
    if (initialCollection) {
      setFormData((prev) => ({
        ...prev,
        collection: initialCollection,
      }));
    }
  }, [initialCollection]);

  const [formStatus, setFormStatus] = useState<{
    show: boolean;
    type: "ok" | "warn";
    message: string;
  }>({
    show: false,
    type: "ok",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: false,
    }));
  };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, boolean> = {};
    const nameVal = formData.name.trim();
    const phoneVal = formData.phone.trim();
    const emailVal = formData.email.trim();
    const cityVal = formData.city.trim();

    if (!nameVal) {newErrors.name = true;}
    if (!phoneVal || phoneVal.replace(/\D/g, "").length < 10) {newErrors.phone = true;}
    if (!emailVal || !/^\S+@\S+\.\S+$/.test(emailVal)) {newErrors.email = true; }
    if (!cityVal) {newErrors.city = true;}

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      setFormStatus({
        show: true,
        type: "warn",
        message: "Please check the highlighted fields.",
      });

      return;
    }
    const formEndpoint =
      getFieldValue(formSection, "form_endpoint", "endpoint", "webhook_url") ||
      "";

    if (formEndpoint) {
      try {
        const bodyData = new FormData();

        Object.entries(formData).forEach(([key, value]) => {
          bodyData.append(key, value);
        });

        const res = await fetch(formEndpoint, {
          method: "POST",
          body: bodyData,
          headers: {
            Accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error();
        }

        setFormStatus({
          show: true,
          type: "ok",
          message:
            "Thank you. We have received your enquiry and will call you back soon.",
        });

        setFormData({
          name: "",
          phone: "",
          email: "",
          city: "",
          role: userTypeOptions[0] || "Homeowner",
          collection: collectionOptions[0] || "",
          message: "",
        });
      } catch {
        setFormStatus({
          show: true,
          type: "warn",
          message: "Could not send the enquiry. Please try again or call us.",
        });
      }
    } else {
      setFormStatus({
        show: true,
        type: "ok",
        message:
          "Thank you. We have received your enquiry and will call you back soon.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        role: userTypeOptions[0] || "Homeowner",
        collection: collectionOptions[0] || "",
        message: "",
      });
    }
  };

  return (
    <main>
      {/* HERO */}
      <section className="phero">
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

            <span>Contact</span>
          </nav>

          <h1
            className="t-xl"
            style={{
              maxWidth: "12ch",
            }}
          >
            {heroTitle}
          </h1>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="sec-tight">
        <div className="wrap cgrid2">
          {/* CONTACT INFORMATION */}
          <div>
            <h2 className="t-m">{infoHeading}</h2>

            <p
              className="lede"
              style={{
                marginTop: "14px",
              }}
            >
              {infoLede}
            </p>

            <div className="info">
              {/* Phone */}
              <div>
                <span className="ic">
                  <Phone className="icon" aria-hidden="true" />
                </span>

                <span>
                  <small>Phone</small>

                  <b>{contactPhone}</b>
                </span>
              </div>

              {/* Email */}
              <div>
                <span className="ic">
                  <Mail className="icon" aria-hidden="true" />
                </span>

                <span>
                  <small>Email</small>

                  <b>{contactEmail}</b>
                </span>
              </div>

              {/* Address */}
              <div>
                <span className="ic">
                  <MapPin className="icon" aria-hidden="true" />
                </span>

                <span>
                  <small>Address</small>

                  <b>{contactAddress}</b>
                </span>
              </div>

              {/* Hours */}
              <div>
                <span className="ic">
                  <Clock className="icon" aria-hidden="true" />
                </span>

                <span>
                  <small>Hours</small>

                  <b>{contactHours}</b>
                </span>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <form className="form" id="enq" noValidate onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className={`field ${errors.name ? "bad" : ""}`}>
              <label htmlFor="f-name">{fullNameLabel}</label>

              <input
                id="f-name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
              />

              <p className="err">Enter your name.</p>
            </div>

            {/* Phone */}
            <div className={`field ${errors.phone ? "bad" : ""}`}>
              <label htmlFor="f-phone">{phoneLabel}</label>

              <input
                id="f-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
              />

              <p className="err">Enter a 10-digit phone number.</p>
            </div>

            {/* Email */}
            <div className={`field ${errors.email ? "bad" : ""}`}>
              <label htmlFor="f-email">{emailLabel}</label>

              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
              />

              <p className="err">Enter a valid email address.</p>
            </div>

            {/* City */}
            <div className={`field ${errors.city ? "bad" : ""}`}>
              <label htmlFor="f-city">{cityLabel}</label>

              <input
                id="f-city"
                name="city"
                autoComplete="address-level2"
                value={formData.city}
                onChange={handleChange}
              />

              <p className="err">Enter your city.</p>
            </div>

            {/* User Type */}
            <div className="field">
              <label htmlFor="f-role">{userTypeLabel}</label>

              <select
                id="f-role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                {userTypeOptions.length > 0 ? (
                  userTypeOptions.map((option, index) => (
                    <option key={`${option}-${index}`} value={option}>
                      {option}
                    </option>
                  ))
                ) : (
                  <>
                    <option>Homeowner</option>
                    <option>Architect or designer</option>
                    <option>Contractor or carpenter</option>
                    <option>Dealer</option>
                    <option>Other</option>
                  </>
                )}
              </select>
            </div>

            {/* Collection */}
            <div className="field">
              <label htmlFor="f-col">{collectionLabel}</label>

              <select
                id="f-col"
                name="collection"
                value={formData.collection}
                onChange={handleChange}
              >
                {collectionOptions.length > 0 ? (
                  collectionOptions.map((option, index) => (
                    <option key={`${option}-${index}`} value={option}>
                      {option}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="">Not sure yet</option>

                    <option value="hybrid-lam">Hybrid Lam</option>

                    <option value="versace-6h">Versace 6H</option>

                    <option value="imazica">Imazica</option>

                    <option value="jutex">Jutex</option>

                    <option value="cork-versace">Cork Versace</option>

                    <option value="sofitek-panels">Sofitek Panels</option>

                    <option value="ubuntu">Ubuntu</option>

                    <option value="fluted-acrylic">Fluted Acrylic</option>
                  </>
                )}
              </select>
            </div>

            {/* Message */}
            <div className="field full">
              <label htmlFor="f-msg">{messageLabel}</label>

              <textarea
                id="f-msg"
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            {/* Submit */}
            <div className="full">
              <button className="btn btn-sapphire" type="submit">
                {submitButtonText}

                <ArrowRight className="icon" aria-hidden="true" />
              </button>
            </div>

            {/* Status */}
            <p
              className={`form-note full ${
                formStatus.show ? `show ${formStatus.type}` : ""
              }`}
              id="formNote"
              role="status"
            >
              {formStatus.message}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
