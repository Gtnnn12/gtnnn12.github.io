import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "../components/Portfolio";

export const Route = createFileRoute("/plugins")({
  head: () => ({
    meta: [
      { title: "Gtnn — Portfolio actualizado" },
      { name: "description", content: "Descubre el portfolio y los proyectos actuales de Gtnn." },
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: "https://gtnnn12.github.io/" }],
  }),
  component: () => <Portfolio view="archive" />,
});
