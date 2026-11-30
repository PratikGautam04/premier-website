"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/ScrollEffects";
import Home from "@/components/Home";
import About from "@/components/About";
import Catalog from "@/components/Catalog";
import Contact from "@/components/Contact";
import Collections from "@/components/Collections";
import { fetchMetadataTemplate } from "@/utils/metadata";
import { MetadataValues } from "@/types/metadata";

export default function Page() {
  const [page, setPage] = useState("home");
  const [collection, setCollection] = useState("hybrid-lam");
  const [metadata, setMetadata] = useState<MetadataValues | null>(null);

  useEffect(() => {
    fetchMetadataTemplate("Home").then(setMetadata);
  }, []);

  useEffect(() => {
    const updatePage = () => {
      const path = window.location.pathname.replace(/^\/|\/$/g, "");
      const params = new URLSearchParams(window.location.search);
      const queryPage = params.get("page");
      const queryId = params.get("id");

      if (path.startsWith("collection-")) {
        setPage("collection");
        setCollection(path.replace("collection-", ""));
      } else {
        setPage(
          queryPage ||
            (path === "catalog" ? "catalogue" : path) ||
            "home"
        );
        if (queryId) setCollection(queryId);
      }
    };

    updatePage();
    window.addEventListener("popstate", updatePage);
    return () => window.removeEventListener("popstate", updatePage);
  }, []);

  const navigate = (nextPage: string, id?: string) => {
    nextPage = nextPage === "catalog" ? "catalogue" : nextPage;
    setPage(nextPage);
    if (id) setCollection(id);

    const path =
      nextPage === "about" || nextPage === "contact" ? `/${nextPage}`: nextPage === "catalogue"? "/catalogue": nextPage === "collection" && id? `/collection-${id}`: "/";
    window.history.pushState({}, "", path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const content = {
    home: <Home onNavigate={navigate} />,
    about: <About onNavigate={navigate} />,
    catalogue: <Catalog onNavigate={navigate} />,
    contact: (
      <Contact onNavigate={navigate} initialCollection={collection} />
    ),
    collection: (
      <Collections collectionId={collection} onNavigate={navigate} />
    ),
  };

  return (
    <>
      <ScrollEffects currentPage={page} />
      <Navbar currentPage={page} onNavigate={navigate} />
      {content[page as keyof typeof content] || content.home}
      <Footer onNavigate={navigate} metadata={metadata} />
    </>
  );
}