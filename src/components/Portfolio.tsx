import { useEffect, useState } from "react";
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

function BrandMark() { return null; }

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

function VertexArt() {
 return <div className="pf-vertex-art" onPointerMove={(e)=>{if(e.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return; const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--rx",`${(e.clientY-r.top-r.height/2)/r.height*-4}deg`);e.currentTarget.style.setProperty("--ry",`${(e.clientX-r.left-r.width/2)/r.width*5}deg`)}} onPointerLeave={e=>{e.currentTarget.style.setProperty("--rx","0deg");e.currentTarget.style.setProperty("--ry","0deg")}}>
 <div className="pf-vertex-visual"><div className="pf-art-top"><span>VERTEX</span><span>IDENTIDAD DIGITAL</span></div><div className="pf-orbit pf-o1"/><div className="pf-orbit pf-o2"/>
 <div className="pf-vertex-caption"><svg className="pf-vertex-mark" viewBox="0 0 160 160" aria-hidden="true"><rect x="6" y="6" width="148" height="148" rx="33" fill="#f2a58c"/><path d="M80 27 131 57v46l-51 30-51-30V57Z" fill="#24212c"/></svg><strong>vertex</strong><small>Comunicación y comunidad</small></div>
 <div className="pf-art-bottom"><span>Proyecto propio</span><a href={vertex} target="_blank" rel="noreferrer" aria-label="Abrir web oficial de Vertex"><ArrowUpRight size={19}/></a></div></div></div>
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
            Proyecto principal.
          </h2>
          <p>
            Un proyecto independiente para conectar amigos y comunidades.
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
          <div className="pf-project-actions">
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
            Me gusta construir.<br/><em>Y seguir mejorando.</em>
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
          Así doy forma<br/><em>a mis ideas.</em>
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
          <p className="pf-eyebrow">¿TIENES ALGO EN MENTE?</p>
          <h2>
            Hagamos algo<br/><em>interesante.</em>
          </h2>
          <p>
            Si quieres hablar de una web, una aplicación o un proyecto, puedes encontrarme aquí.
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
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const obs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("pf-visible");obs.unobserve(entry.target)}}},{threshold:.08});
    document.querySelectorAll(".pf-section").forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight)el.classList.add("pf-reveal");obs.observe(el)});
    return ()=>obs.disconnect();
  },[]);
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
                  <span className="pf-status-dot" /> GTNN / PORTFOLIO <span className="pf-hero-location">DESARROLLO INDEPENDIENTE</span>
                </div>
                <h1>
                  Hola, soy Gtnn.<br/><em>Creo productos digitales.</em>
                </h1>
                <p className="pf-hero-description">
                  Diseño interfaces, desarrollo aplicaciones y convierto ideas en proyectos que se pueden utilizar de verdad.
                </p>
                <div className="pf-hero-actions">
                  <a className="pf-button pf-button-primary" href="#proyectos">
                    Ver mi trabajo <ArrowDown size={18} />
                  </a>
                  <a className="pf-button pf-button-secondary" href="#sobre-mi">
                    Conóceme <ArrowUpRight size={17} />
                  </a>
                </div>
                <div className="pf-hero-foot" hidden>
                  <span>Desarrollo web</span>
                  <span>Aplicaciones</span>
                  <span>Producto digital</span>
                </div>
              </div>

            </section>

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
        <span>© 2026 Gtnn</span>
        <a href={github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}
