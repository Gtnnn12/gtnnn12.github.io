import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "../components/Portfolio";

export const Route = createFileRoute("/vertex")({
  head: () => ({
    meta: [
      { title: "Vertex — Proyecto de Gtnn" },
      {
        name: "description",
        content: "Vertex es un proyecto independiente de comunicación y comunidades en desarrollo.",
      },
      { property: "og:title", content: "Vertex — Proyecto de Gtnn" },
      {
        property: "og:description",
        content: "Un proyecto digital en desarrollo para conectar personas y comunidades.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://gtnnn12.github.io/vertex/" }],
  }),
  component: () => <Portfolio view="vertex" />,
});
