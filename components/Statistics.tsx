"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { MetadataValues } from "@/types/metadata";
import {
  fetchMetadataTemplate,
  getSection,
  getField,
  getCardJsonData,
} from "@/utils/metadata";

interface StatisticsProps {
  metadata?: MetadataValues | null;
  variant?: "home" | "about";
}

export default function Statistics({
  metadata: propMetadata,
  variant = "home",
}: StatisticsProps) {
  const [homeMetadata, setHomeMetadata] = useState<MetadataValues | null>(
    propMetadata || null
  );

  useEffect(() => {
    if (propMetadata?.statistics) {
      setHomeMetadata(propMetadata);
      return;
    }
    // Always fetch Home metadata as single source of truth for Statistics
    fetchMetadataTemplate("Home").then((data) => {
      if (data) setHomeMetadata(data);
    });
  }, [propMetadata]);

  const activeMetadata = propMetadata?.statistics ? propMetadata : homeMetadata;

  const statsSection = useMemo(
    () => getSection(activeMetadata, "statistics", "stats", "stats_section"),
    [activeMetadata]
  );

  const statsCardField = useMemo(
    () => getField(statsSection, "items", "cards", "statistics"),
    [statsSection]
  );

  const statsCardData = useMemo(
    () => getCardJsonData<Record<string, string>>(statsCardField),
    [statsCardField]
  );

  const statsData = useMemo(() => {
    if (statsCardData && statsCardData.length > 0) {
      return statsCardData.map((item) => {
        const number = item.number || "0";
        const target = parseInt(number.replace(/\D/g, ""), 10) || 0;
        const suffix = item.suffix !== undefined ? item.suffix : "+";
        const label = item.label || "Items";

        return {
          target,
          suffix,
          label,
        };
      });
    }

    return [
      { target: 300, suffix: "+", label: "Designs" },
      { target: 500, suffix: "+", label: "Dealers" },
      { target: 12, suffix: "+", label: "Collections" },
      { target: 10, suffix: "k+", label: "Sq ft warehouse" },
    ];
  }, [statsCardData]);

  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    setCounts(statsData.map(() => 0));
  }, [statsData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!statsInView) return;

    const duration = 1600;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);

      setCounts(statsData.map((stat) => Math.round(stat.target * ease)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [statsInView, statsData]);

  if (variant === "about") {
    return (
      <section className="facts" ref={statsRef}>
        <div className="wrap">
          <h2>A few more facts about us in numbers</h2>
          <div className="row">
            {statsData.map((stat, idx) => (
              <div className="fact" key={idx}>
                <b>
                  <em>{statsInView ? counts[idx] : stat.target}</em>
                  <i>{stat.suffix}</i>
                </b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="stats" ref={statsRef}>
      <div className="wrap">
        <div className="row">
          {statsData.map((stat, idx) => (
            <div className="stat" key={idx}>
              <b>
                <em>{statsInView ? counts[idx] : stat.target}</em>
                <i>{stat.suffix}</i>
              </b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
