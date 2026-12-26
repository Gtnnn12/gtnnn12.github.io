import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "../components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gtnn — Diseño y desarrollo digital" },
      {
        name: "description",
        content:
          "Portfolio independiente de Gtnn. Desarrollo de productos digitales, aplicaciones y Vertex.",
      },
      { property: "og:title", content: "Gtnn — Diseño y desarrollo digital" },
      {
        property: "og:description",
        content: "Ideas, tecnología y proyectos con intención. Conoce mi trabajo y Vertex.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://gtnnn12.github.io/" }],
  }),
  component: () => <Portfolio />,
});
