// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.pamculley-mccullough.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.pamculley-mccullough.com/","title_tag":"Soul Love & Afterlife Communication | Pam Culley-McCullough","meta_description":"Discover Soul Love, healing trauma and emotional healing through Pam Culley-McCullough’s memoir on alcoholism recovery, spiritual connection and personal transformation."},{"page_url":"https://www.pamculley-mccullough.com/about","title_tag":"Alcoholism Recovery & Soul Love | Pam Culley-McCullough","meta_description":"Learn how Pam Culley-McCullough’s journey through alcoholism recovery, healing trauma and Soul Love led to deep spiritual connection, emotional healing and personal transformation."},{"page_url":"https://www.pamculley-mccullough.com/free-meditation","title_tag":"Guided Meditation & Personal Transformation | Pam Culley","meta_description":"Download free meditation resources for guided meditation, inner peace, emotional healing and personal transformation inspired by Soul Love and spiritual connection."},{"page_url":"https://www.pamculley-mccullough.com/contact","title_tag":"Afterlife Communication & Healing | Pam Culley-McCullough","meta_description":"Contact Pam Culley-McCullough for afterlife communication, spiritual connection and emotional healing support inspired by Soul Love, alcoholism recovery and personal transformation."},{"page_url":"https://www.pamculley-mccullough.com/copy-of-contact","title_tag":"Privacy Policy & Terms | Pam Culley-McCullough","meta_description":"Read how Pam Culley-McCullough protects your personal information when you access free meditation resources, Soul Love teachings, afterlife communication and spiritual content."}],"keywords":["guided meditation","soul love","alcoholism recovery","spiritual connection","personal transformation","healing trauma","afterlife communication","pam culley-mccullough","emotional healing","free meditation resources"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.pamculley-mccullough.com/#person",
  "name": "Pam Culley-McCullough",
  "url": "https://www.pamculley-mccullough.com/",
  "description": "Pam Culley-McCullough is the author of the memoir \"The Promise of Soul Love: Unexpected Gifts From Here and Beyond,\" an international Amazon best seller that received the Gold Medal Award from Global Book Awards in August 2024. A former psychologist, she writes and shares insights about healing from trauma, addiction, loss, and the transformative power of love and afterlife connections.",
  "image": [
    "https://static.wixstatic.com/media/a6b358_e0d9bc1c3be4410ea59853033cd1bf11~mv2.jpeg/v1/fill/w_371,h_450,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/PamBlue2019SocialMediaColor.jpeg",
    "https://static.wixstatic.com/media/a6b358_d3d4282fd8ab43939fa51f66e7c88127~mv2.jpeg/v1/fill/w_274,h_430,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/a6b358_d3d4282fd8ab43939fa51f66e7c88127~mv2.jpeg",
    "https://static.wixstatic.com/media/a6b358_d3d4282fd8ab43939fa51f66e7c88127~mv2.jpeg/v1/fill/w_115,h_170,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pam%20Culleymccullough_cover_18.jpeg"
  ],
  "jobTitle": [
    "Author",
    "Psychologist"
  ],
  "knowsAbout": [
    "Addiction",
    "Alcoholism",
    "Trauma",
    "Inherited trauma",
    "Recovery",
    "Afterlife connection",
    "Spiritual healing",
    "Memoir writing",
    "Grief and loss",
    "Relationship healing"
  ],
  "sameAs": [
    "https://www.facebook.com"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "email": "pam@pamcmc.com"
  },
  "worksFor": {
    "@type": "Organization",
    "@id": "https://www.pamculley-mccullough.com/#organization",
    "name": "Pam Culley-McCullough",
    "url": "https://www.pamculley-mccullough.com/",
    "logo": "https://static.wixstatic.com/media/79fcb7_9f083614410243c296bfbb26d5af1737~mv2.png/v1/fill/w_373,h_56,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pam-Culley-McCullough-Full-Logo-Transpar.png"
  },
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Author",
    "description": "Author of memoir and spiritual writings focused on healing from trauma, addiction, and loss through love, forgiveness, and connection with Spirit."
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.pamculley-mccullough.com/"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
