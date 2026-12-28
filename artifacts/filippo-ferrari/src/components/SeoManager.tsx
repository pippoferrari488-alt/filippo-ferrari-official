import { useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/i18n/Language";

const BASE_URL = "https://filippo-ferrari-official.vercel.app";
const PORTRAIT_URL = "https://filippo-ferrari-official.vercel.app/site-assets/profile-portrait.jpeg?v=ce2fb8b";
const GALLERY_IMAGE = "https://filippo-ferrari-official.vercel.app/gallery/audi-r8-gt3/09_IMG_0927.jpg";

const pagesIt: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Filippo Ferrari – Pilota automobilistico | Sito ufficiale",
    description:
      "Sito ufficiale di Filippo Ferrari, pilota automobilistico italiano. Scopri il suo percorso nel motorsport, la carriera sportiva, la galleria e le opportunità di partnership.",
  },
  "/chi-sono": {
    title: "Filippo Ferrari | Profilo e percorso",
    description:
      "Profilo e percorso sportivo di Filippo Ferrari: dal karting alle vetture turismo, fino alle esperienze con Audi R8 GT3 e Wolf Racing Cars.",
  },
  "/partner": {
    title: "Filippo Ferrari | Partnership Motorsport",
    description:
      "Partnership motorsport con Filippo Ferrari: comunicazione, attivazioni su misura e il concept Scan The Race.",
  },
  "/galleria": {
    title: "Filippo Ferrari | Galleria Motorsport",
    description:
      "Galleria fotografica del percorso di Filippo Ferrari: Audi R8 GT3, Wolf Racing Cars, Clio Cup, Cupra TCR e karting.",
  },
  "/contatti": {
    title: "Filippo Ferrari | Contatti",
    description:
      "Contatti ufficiali di Filippo Ferrari per opportunità sportive, partnership, media e collaborazioni professionali.",
  },
  "/privacy": {
    title: "Filippo Ferrari | Privacy Policy",
    description:
      "Informativa sul trattamento dei dati personali inviati attraverso il sito ufficiale di Filippo Ferrari.",
  },
};

const pagesEn: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Filippo Ferrari – Racing Driver | Official Website",
    description:
      "Official website of Italian racing driver Filippo Ferrari. Profile, motorsport journey, media, partnerships and contact information.",
  },
  "/chi-sono": {
    title: "Filippo Ferrari | Profile & Racing Journey",
    description:
      "Filippo Ferrari's profile and racing journey, from karting and touring cars to experiences with the Audi R8 GT3 and Wolf Racing Cars.",
  },
  "/partner": {
    title: "Filippo Ferrari | Motorsport Partnerships",
    description:
      "Motorsport partnerships with Filippo Ferrari: communication, tailored activations and the Scan The Race concept.",
  },
  "/galleria": {
    title: "Filippo Ferrari | Motorsport Gallery",
    description:
      "Photo gallery from Filippo Ferrari's racing journey, including Audi R8 GT3, Wolf Racing Cars, Clio Cup, Cupra TCR and karting.",
  },
  "/contatti": {
    title: "Filippo Ferrari | Contact",
    description:
      "Official contact details for Filippo Ferrari regarding racing opportunities, partnerships, media and professional collaborations.",
  },
  "/privacy": {
    title: "Filippo Ferrari | Privacy Policy",
    description:
      "Information on the processing of personal data submitted through Filippo Ferrari's official website.",
  },
};

function meta(selector: string, content: string) {
  document
    .querySelector<HTMLMetaElement>(selector)
    ?.setAttribute("content", content);
}

export default function SeoManager() {
  const [location] = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path =
      location.split("#")[0].replace(/\/+$/, "") || "/";

    const pages = language === "en" ? pagesEn : pagesIt;
    const page = pages[path] ?? pages["/"];
    const canonical =
      path === "/"
        ? `${BASE_URL}/`
        : `${BASE_URL}${path}`;

    document.title = page.title;
    document.documentElement.lang = language;

    meta('meta[name="description"]', page.description);
    meta('meta[property="og:title"]', page.title);
    meta('meta[property="og:description"]', page.description);
    meta('meta[property="og:url"]', canonical);
    meta('meta[name="twitter:title"]', page.title);
    meta('meta[name="twitter:description"]', page.description);

    const usePortrait = path === "/" || path === "/chi-sono";
    const image = usePortrait ? PORTRAIT_URL : GALLERY_IMAGE;
    meta('meta[property="og:image"]', image);
    meta('meta[name="twitter:image"]', image);

    // Keep structured image data consistent after client-side navigation.
    let schema = document.querySelector<HTMLScriptElement>("#page-image-structured-data");
    if (usePortrait) {
      if (!schema) {
        schema = document.createElement("script");
        schema.id = "page-image-structured-data";
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": canonical + "#webpage",
        url: canonical,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: PORTRAIT_URL,
          contentUrl: PORTRAIT_URL,
          width: 1424,
          height: 1190,
        },
        mainEntity: { "@id": BASE_URL + "/#person" },
      });
    } else {
      schema?.remove();
    }

    const link =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (link) link.href = canonical;
  }, [location, language]);

  return null;
}
