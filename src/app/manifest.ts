import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Physica — Зачем нужна физика, великие учёные и формулы 8 класса",
    short_name: "Physica",
    description:
      "Интерактивный сайт о природе физики: великие учёные, формулы 8 класса с калькулятором и таблицей констант.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#121413",
    lang: "ru",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
