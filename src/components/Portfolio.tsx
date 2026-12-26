import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Layers3,
  Menu,
  X,
} from "lucide-react";
import "../portfolio.css";

type View = "home" | "vertex" | "archive";
const github = "https://github.com/Gtnnn12";
const vertex = "https://vertex-web-1mn.pages.dev/";
const discord = "elg1t4n0";

const groups = [
  { title: "Interfaces", label: "01", tags: ["TypeScript", "React", "Tailwind CSS", "Vite"] },
  { title: "Aplicaciones", label: "02", tags: ["Node.js", "Electron", "PostgreSQL"] },
  {
    title: "Flujo de trabajo",
    label: "03",
    tags: ["Git & GitHub", "IA aplicada", "Prototipado", "Pruebas"],
  },
];

function BrandMark({ large = false }: { large?: boolean }) {
  return (
    <svg
      className={large ? "pf-mark pf-mark-large" : "pf-mark"}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M47 18.5A22 22 0 1 0 54 34H33v-8h29v8C61 50 48 62 32 62S2 49 2 32 15 2 32 2c10 0 19 5 25 12l-10 4.5Z"
        fill="currentColor"
      />
      <path d="M42 35h13v8H42z" fill="#9EBAF9" />
    </svg>
  );
}

function Header({ home }: { home: boolean }) {
  const [menu, setMenu] = useState(false);
  const links = [
    { href: home ? "#proyectos" : "/#proyectos", title: "Proyectos" },
    { href: home ? "#sobre-mi" : "/#sobre-mi", title: "Sobre mí" },
    { href: home ? "#tecnologias" : "/#tecnologias", title: "Tecnologías" },
    { href: home ? "#contacto" : "/#contacto", title: "Contacto" },
  ];
  return (
    <header className="pf-header">
      <div className="pf-nav pf-container">
        <a className="pf-brand" href={home ? "#top" : "/"} aria-label="Gtnn, inicio">
          <BrandMark />
          <span>
            gtnn<span className="pf-accent">.</span>
          </span>
        </a>
        <nav className="pf-navlinks" aria-label="Principal">
          {links.map((link) => (
            <a key={link.title} href={link.href}>
              {link.title}
            </a>
          ))}
        </nav>
        <a className="pf-navgithub" href={github} target="_blank" rel="noreferrer">
          <Github size={17} aria-hidden="true" />
          <span>GitHub</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <button
          className="pf-menu"
          type="button"
          aria-label={menu ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={menu}
          aria-controls="pf-menu-panel"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menu && (
        <nav id="pf-menu-panel" className="pf-mobile-nav" aria-label="Navegación móvil">
          {links.map((link) => (
            <a key={link.title} href={link.href} onClick={() => setMenu(false)}>
              {link.title}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function HeroArt() {
  return (
    <div className="pf-hero-art" aria-hidden="true">
      <svg viewBox="0 0 560 540" className="pf-hero-svg" fill="none">
        <defs>
          <radialGradient id="halo">
            <stop stopColor="#8296D8" stopOpacity=".31" />
            <stop offset="1" stopColor="#181E32" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="#E4EDFC" />
            <stop offset=".34" stopColor="#8899BB" />
            <stop offset=".65" stopColor="#2B344A" />
            <stop offset="1" stopColor="#AEBAE8" />
          </linearGradient>
          <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0V36" stroke="#A8B9EF" strokeOpacity=".075" />
          </pattern>
        </defs>
        <circle cx="280" cy="270" r="248" fill="url(#halo)" />
        <rect x="30" y="24" width="500" height="492" rx="38" fill="url(#grid)" />
        <circle
          cx="280"
          cy="270"
          r="204"
          stroke="#8EA2DE"
          strokeOpacity=".18"
          strokeDasharray="2 9"
        />
        <circle cx="280" cy="270" r="184" stroke="#8EA2DE" strokeOpacity=".13" />
        <ellipse
          cx="280"
          cy="270"
          rx="232"
          ry="152"
          transform="rotate(-37 280 270)"
          stroke="#B2C5FF"
          strokeOpacity=".25"
        />
        <ellipse
          cx="280"
          cy="270"
          rx="232"
          ry="152"
          transform="rotate(37 280 270)"
          stroke="#B2C5FF"
          strokeOpacity=".11"
        />
        <path d="M98 270h364M280 88v364" stroke="#9CACD8" strokeOpacity=".095" />
        <circle cx="451" cy="133" r="4" fill="#B2C8FF" />
        <circle cx="117" cy="404" r="3" fill="#9EBAF9" fillOpacity=".8" />
        <g transform="translate(155 145) scale(3.9)">
          <path
            d="M47 18.5A22 22 0 1 0 54 34H33v-8h29v8C61 50 48 62 32 62S2 49 2 32 15 2 32 2c10 0 19 5 25 12l-10 4.5Z"
            fill="#060911"
            stroke="#313A4D"
            strokeWidth="1.8"
            transform="translate(1.7 2.8)"
          />
          <path
            d="M47 18.5A22 22 0 1 0 54 34H33v-8h29v8C61 50 48 62 32 62S2 49 2 32 15 2 32 2c10 0 19 5 25 12l-10 4.5Z"
            fill="url(#metal)"
            stroke="#C1D1F8"
            strokeOpacity=".6"
            strokeWidth=".3"
          />
        </g>
        <path
          d="M58 62h26M58 62v26M502 62h-26M502 62v26M58 478h26M58 478v-26M502 478h-26M502 478v-26"
          stroke="#A3B4E5"
          strokeOpacity=".34"
        />
        <path d="M393 354h55v25h34" stroke="#9EBAF9" strokeOpacity=".4" />
        <circle cx="482" cy="379" r="3" fill="#9EBAF9" />
      </svg>
      <div className="pf-art-meta">
        <span>
          <i /> IDENTIDAD DIGITAL
        </span>
        <span>GTNN / 2026</span>
      </div>
      <div className="pf-art-note">
        <span>G.</span>
        <p>
          Ideas en movimiento.
          <br />
          Software con intención.
        </p>
      </div>
    </div>
  );
}

function VertexArt() {
  return (
    <div className="pf-vertex-art" aria-hidden="true">
      <div className="pf-vertex-visual">
        <div className="pf-orbit pf-orbit-one" />
        <div className="pf-orbit pf-orbit-two" />
        <div className="pf-orbit pf-orbit-three" />
        <svg className="pf-vertex-mark" viewBox="0 0 140 118" fill="none">
          <defs>
            <linearGradient
              id="vertexmark"
              x1="10"
              y1="0"
              x2="128"
              y2="116"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F4F7FF" />
              <stop offset="1" stopColor="#91AEF7" />
            </linearGradient>
          </defs>
          <path
            d="M4 13h34L70 78l32-65h34L70 118 4 13Z"
            fill="#657FAC"
            opacity=".21"
            transform="translate(0 4)"
          />
          <path d="M4 8h34L70 73l32-65h34L70 113 4 8Z" fill="url(#vertexmark)" />
          <path d="M70 73 102 8h34L70 113V73Z" fill="#7B9CEE" opacity=".24" />
        </svg>
        <div className="pf-vertex-caption">
          <span>V E R T E X</span>
          <small>Comunicación · Comunidad</small>
        </div>
        <div className="pf-vertex-spark pf-spark-one" />
        <div className="pf-vertex-spark pf-spark-two" />
        <div className="pf-vertex-label">CONCEPTO VISUAL / 01</div>
      </div>
    </div>
  );
}

function Project({ detail = false }: { detail?: boolean }) {
  return (
    <section id="proyectos" className="pf-section pf-project-section">
      <div className="pf-section-kicker">
        <span>01</span>
        <i /> Proyecto destacado
      </div>
      {!detail && (
        <div className="pf-section-heading">
          <h2>
            Construyendo
            <br />
            <em>lo que viene.</em>
          </h2>
          <p>
            Una idea propia, un producto real en desarrollo y el reto de transformar la comunicación
            digital.
          </p>
        </div>
      )}
      <article className="pf-project">
        <div className="pf-project-info">
          <div className="pf-project-state">
            <span className="pf-status-dot" /> En desarrollo
          </div>
          <div>
            <p className="pf-eyebrow">PRODUCTO DIGITAL / 01</p>
            <h2 className="pf-project-name">
              Vertex<span>.</span>
            </h2>
            <p className="pf-project-lead">Haz sitio para tu gente.</p>
            <p className="pf-project-text">
              Una plataforma de comunicación y comunidades para conectar de una forma más personal.
              Un proyecto independiente en el que exploro diseño de interfaces, experiencias de
              escritorio y la infraestructura de un producto digital.
            </p>
          </div>
          <div className="pf-project-tags">
            <span>React</span>
            <span>TypeScript</span>
            <span>Electron</span>
            <span>Node.js</span>
          </div>
          <div className="pf-project-links">
            {detail ? (
              <a
                className="pf-button pf-button-primary"
                href={vertex}
                target="_blank"
                rel="noreferrer"
              >
                Conocer Vertex <ArrowUpRight size={18} />
              </a>
            ) : (
              <a className="pf-button pf-button-primary" href="/vertex">
                Explorar proyecto <ArrowUpRight size={18} />
              </a>
            )}{" "}
            {detail ? (
              <a className="pf-textlink" href="/#proyectos">
                Volver al portfolio <ArrowLeft size={16} />
              </a>
            ) : (
              <a className="pf-textlink" href={vertex} target="_blank" rel="noreferrer">
                Sitio de Vertex <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
        <VertexArt />
      </article>
      {detail && (
        <p className="pf-detail-note">
          Vertex está en desarrollo. Su alcance y disponibilidad pueden cambiar a medida que avance
          la beta. Este portfolio describe el proyecto, no promete funciones todavía no verificadas.
        </p>
      )}
    </section>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="pf-section">
      <div className="pf-section-kicker">
        <span>02</span>
        <i /> Sobre mí
      </div>
      <div className="pf-about">
        <div>
          <h2>
            Curiosidad.
            <br />
            Criterio.
            <br />
            <em>Creación.</em>
          </h2>
          <div className="pf-about-caption">
            <BrandMark />
            <span>GTNN / DESARROLLO INDEPENDIENTE</span>
          </div>
        </div>
        <div className="pf-about-copy">
          <p className="pf-about-lead">
            Me gusta entender cómo funcionan las cosas y después imaginar cómo podrían funcionar
            mejor.
          </p>
          <p>
            Creo productos digitales desde la idea hasta la interfaz, cuidando tanto lo que se ve
            como lo que ocurre detrás. Me interesan el desarrollo web, las aplicaciones de
            escritorio, la personalización y el diseño de experiencias que se sientan naturales.
          </p>
          <p>
            Trabajo combinando dirección creativa, desarrollo asistido por inteligencia artificial y
            revisión iterativa. Siempre busco convertir una idea útil en algo real que pueda probar,
            mejorar y compartir.
          </p>
          <div className="pf-principles">
            <span>
              <Layers3 size={15} /> Diseño con intención
            </span>
            <span>
              <Code2 size={15} /> Tecnología aplicada
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tech() {
  return (
    <section id="tecnologias" className="pf-section">
      <div className="pf-section-kicker">
        <span>03</span>
        <i /> Herramientas
      </div>
      <div className="pf-section-heading">
        <h2>
          El lenguaje
          <br />
          <em>de las ideas.</em>
        </h2>
        <p>Tecnologías y herramientas con las que construyo y exploro proyectos digitales.</p>
      </div>
      <div className="pf-tech-list">
        {groups.map((group) => (
          <article key={group.label} className="pf-tech-item">
            <div className="pf-tech-title">
              <span>{group.label}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="pf-tech-tags">
              {group.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText(discord);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }
  return (
    <section id="contacto" className="pf-section pf-contact">
      <div className="pf-section-kicker">
        <span>04</span>
        <i /> Contacto
      </div>
      <div className="pf-contact-inner">
        <div>
          <p className="pf-eyebrow">CONVERSACIONES QUE SE CONVIERTEN EN IDEAS</p>
          <h2>
            ¿Qué hacemos
            <br />
            <em>después?</em>
          </h2>
          <p>
            Descubre mis proyectos, propuestas y experimentos. Siempre hay algo nuevo que aprender.
          </p>
        </div>
        <div className="pf-contact-links">
          <a href={github} target="_blank" rel="noreferrer">
            <span>
              <Github size={23} />
              <span>
                <strong>GitHub</strong>
                <small>@Gtnnn12</small>
              </span>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <button type="button" onClick={copyDiscord} title="Copiar usuario de Discord">
            <span>
              <span className="pf-discord-icon" aria-hidden="true">
                D
              </span>
              <span>
                <strong>Discord</strong>
                <small>@{discord}</small>
              </span>
            </span>
            {copied ? <Check size={19} /> : <Copy size={19} />}
          </button>
          <span className="pf-contact-feedback" role="status">
            {copied ? "Usuario copiado" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}

export function Portfolio({ view = "home" }: { view?: View }) {
  const home = view === "home";
  return (
    <div className="pf">
      <a className="pf-skip" href="#contenido">
        Saltar al contenido
      </a>
      <Header home={home} />
      <main id="contenido" className="pf-container pf-main">
        {home && (
          <>
            <section id="top" className="pf-hero">
              <span id="top:blackcrown" className="pf-legacy-anchor" aria-hidden="true" />
              <div className="pf-hero-copy">
                <div className="pf-eyebrow pf-hero-eyebrow">
                  <span className="pf-status-dot" /> Portfolio independiente{" "}
                  <span className="pf-eyebrow-divider" /> 2026
                </div>
                <h1>
                  Hola,
                  <br />
                  soy{" "}
                  <em>
                    Gtnn<span>.</span>
                  </em>
                </h1>
                <p className="pf-hero-description">
                  Diseño y desarrollo de productos digitales. Construyo ideas que conectan
                  tecnología, creatividad y personas.
                </p>
                <div className="pf-hero-actions">
                  <a className="pf-button pf-button-primary" href="#proyectos">
                    Ver mis proyectos <ArrowDown size={18} />
                  </a>
                  <a className="pf-button pf-button-secondary" href="#sobre-mi">
                    Sobre mí <ArrowUpRight size={17} />
                  </a>
                </div>
                <div className="pf-hero-foot">
                  <span>Desarrollo web</span>
                  <span>Aplicaciones</span>
                  <span>Producto digital</span>
                </div>
              </div>
              <HeroArt />
            </section>
            <div className="pf-scrollline" aria-hidden="true">
              <span>SCROLL PARA EXPLORAR</span>
              <i />
              <span>01 — 04</span>
            </div>
            <Project />
            <About />
            <Tech />
            <Contact />
          </>
        )}
        {view === "vertex" && (
          <div className="pf-detail">
            <a href="/" className="pf-back">
              <ArrowLeft size={17} /> Portfolio
            </a>
            <Project detail />
            <About />
            <Contact />
          </div>
        )}
        {view === "archive" && (
          <section className="pf-archive">
            <p className="pf-eyebrow">PORTFOLIO / ACTUALIZACIÓN</p>
            <h1>
              Una nueva <em>etapa.</em>
            </h1>
            <p>
              Esta sección ya no forma parte del portfolio. Puedes descubrir los proyectos actuales
              en la portada.
            </p>
            <a className="pf-button pf-button-primary" href="/">
              Volver al portfolio <ArrowUpRight size={18} />
            </a>
          </section>
        )}
      </main>
      <footer className="pf-footer pf-container">
        <a className="pf-brand" href={home ? "#top" : "/"} aria-label="Gtnn, inicio">
          <BrandMark />
          <span>
            gtnn<span className="pf-accent">.</span>
          </span>
        </a>
        <span>© 2026 Gtnn · Creando con intención.</span>
        <a href={github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
