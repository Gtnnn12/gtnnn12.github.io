import { useEffect, useRef, useState } from "react";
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
  MessageCircle,
  Mic,
  Hash,
  Users,
  Settings,
  Compass,
  Search,
  Plus,
  ArrowRight,
  Video,
  X,
} from "lucide-react";
import "../portfolio.css";
import { mountPixelField } from "../pixel-field";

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

const demoTabs=["Conversaciones","Comunidades","Voz"];
const demoMessages=[["N","Nora","18:42","¿Nos vemos esta noche?"],["M","Mateo","18:43","¡Sí! Dejo el canal listo."],["L","Luna","18:45","Perfecto, me apunto. ✦"],["N","Nora","18:46","¡Nos vemos por aquí!"]];
function IconCycle(){return <span className="pf-inline-icon" aria-hidden="true"><span><Code2 size={26} strokeWidth={2.2}/></span><span><Layers3 size={26} strokeWidth={2.2}/></span><span><MessageCircle size={26} strokeWidth={2.2}/></span></span>}
function PixelField(){const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{if(ref.current)return mountPixelField(ref.current);return undefined},[]);return <div className="pf-pixel-stage" aria-hidden="true"><canvas ref={ref} className="pf-pixel-canvas"/><span className="pf-pixel-id">GTNN / DIGITAL WORKS</span><span className="pf-pixel-coord">X 01 · Y 26</span></div>}
function DemoWindow({mode}:{mode:number}){
 return <div className="pf-demo-window" data-mode={mode}>
 <div className="pf-demo-titlebar"><div className="pf-window-dots"><i/><i/><i/></div><span>vertex</span><span className="pf-window-meta">DEMOSTRACIÓN</span></div>
 <div className="pf-app-grid">
  <aside className="pf-app-rail" aria-hidden="true"><span className="pf-vmark">v</span><span className="pf-app-server active">L</span><span className="pf-app-server pf-server-two">P</span><span className="pf-app-server pf-server-three">+</span><span className="pf-app-rail-bottom"><Settings size={14}/></span></aside>
  <aside className="pf-app-side"><div className="pf-app-search"><Search size={12}/> Buscar</div><div className="pf-app-space"><span>La sobremesa</span><span>⌄</span></div><div className="pf-app-cat">COMUNIDAD</div><div className={mode===0?"pf-app-channel current":"pf-app-channel"}><Hash size={12}/> general</div><div className="pf-app-channel"><Hash size={12}/> planes-del-finde</div><div className={mode===1?"pf-app-channel current":"pf-app-channel"}><Compass size={12}/> Explorar</div><div className="pf-app-cat">SALAS DE VOZ</div><div className={mode===2?"pf-app-channel current":"pf-app-channel"}><Mic size={12}/> La sala</div><div className="pf-app-user"><span className="pf-avatar a-orange">G</span><span>Invitado <small>Demo</small></span><Mic size={13}/></div></aside>
  <div className="pf-app-content">
   <div className="pf-app-contentbar">{mode===0?<><Hash size={15}/> general</>:mode===1?<><Compass size={15}/> Explorar comunidades</>:<><Mic size={15}/> La sala</>}<span><Users size={14}/><Search size={13}/></span></div>
   {mode===0&&<div className="pf-app-mode pf-app-chat" key="chat"><div className="pf-app-intro"><span className="pf-app-intro-icon">#</span><strong>Bienvenido a general.</strong><small>Un lugar para hablar con tu gente.</small></div><div className="pf-app-day"><span/>HOY<span/></div>{demoMessages.map((m,i)=><div className="pf-demo-msg" key={i}><span className={"pf-avatar a-"+["orange","blue","violet","orange"][i]}>{m[0]}</span><div><div className="pf-msg-name">{m[1]} <small>{m[2]}</small></div><p>{m[3]}</p></div></div>)}<div className="pf-app-compose"><Plus size={14}/> Escribe un mensaje… <span>◇</span></div></div>}
   {mode===1&&<div className="pf-app-mode pf-app-explore" key="explore"><div className="pf-explore-heading"><span>DESCUBRE TU ESPACIO</span><strong>Encuentra tu comunidad.</strong><small>Espacios de ejemplo para compartir aficiones.</small></div><div className="pf-explore-grid">{[["La sobremesa","Conversaciones","orange"],["Punto de partida","Proyectos creativos","blue"],["La partida","Gaming","violet"],["Zona tranquila","Un lugar para charlar","green"]].map((c,i)=><div key={i} className="pf-explore-card"><div className={"pf-explore-art "+c[2]}><span>{["✺","◈","▥","✳"][i]}</span></div><strong>{c[0]}</strong><small>{c[1]}</small></div>)}</div></div>}
   {mode===2&&<div className="pf-app-mode pf-app-voice" key="voice"><div className="pf-voice-intro">La sala <span>· DEMO</span></div><div className="pf-voice-grid">{["Nora","Mateo","Luna","Invitado"].map((n,i)=><div key={n} className="pf-voice-tile"><div className={"pf-voice-avatar a-"+["orange","blue","violet","green"][i]}>{n[0]}</div><span>{n}</span><Mic size={12}/></div>)}</div><div className="pf-voice-controls"><span><Mic size={16}/></span><span><Video size={16}/></span><span className="pf-voice-end">Salir</span></div></div>}
  </div>
  <aside className="pf-app-members"><div className="pf-app-cat">EN EL GRUPO</div>{[["N","Nora","orange"],["M","Mateo","blue"],["L","Luna","violet"]].map((m,i)=><div className="pf-app-member" key={i}><span className={"pf-avatar a-"+m[2]}>{m[0]}</span><span>{m[1]}<small>En línea</small></span><i/></div>)}</aside>
 </div>
 </div>
}
function Project({detail=false}:{detail?:boolean}){
 const [mode,setMode]=useState(0);
 return <section id="proyectos" className="pf-section pf-showcase pf-tech-stage">
  <div className="pf-frame-showcase">
   <div className="pf-frame-heading">
    <div className="pf-kicker-v5" data-motion="rise"><span>01</span><i/> TRABAJO SELECCIONADO</div>
    <h2 data-motion="heading">Productos con una identidad propia. <IconCycle/></h2>
    <p data-motion="rise">Diseño, desarrollo y evolución de un producto digital, desde el concepto hasta la experiencia.</p>
   </div>
   <div className="pf-project-showcase" data-motion="card">
    <div className="pf-project-editorial">
     <div className="pf-project-brand"><span className="pf-vertex-glyph" aria-hidden="true"><svg viewBox="0 0 42 42"><rect x="1" y="1" width="40" height="40" rx="10" fill="#f19772"/><path d="M21 7 34 15v12l-13 8-13-8V15Z" fill="#202024"/></svg></span><strong>Vertex</strong></div>
     <p className="pf-project-slogan">Tu gente. Tu lugar.</p>
     <p className="pf-project-text">Una plataforma de comunicación y comunidades en desarrollo. Exploro cómo los grupos de amigos pueden conversar, compartir espacios y personalizar su experiencia digital.</p>
     <span className="pf-project-state"><span className="pf-status-dot"/> En desarrollo</span>
     <div className="pf-project-links"><a className="pf-button pf-button-primary" href={vertex} target="_blank" rel="noreferrer">Visitar Vertex <ArrowUpRight size={16}/></a>{!detail&&<a href="/vertex" className="pf-project-more">Ver proyecto <ArrowRight size={15}/></a>}</div>
    </div>
    <div className="pf-showcase-visual pf-glass" data-glass>
      <div className="pf-showcase-top"><span><i/> VISTA DE PRODUCTO</span><span>VERTEX / 01</span></div>
      <div className="pf-demo-shell"><DemoWindow mode={mode}/></div>
      <div className="pf-showcase-foot"><div className="pf-demo-tabs" role="group" aria-label="Explorar conceptos de Vertex">{demoTabs.map((t,i)=><button type="button" className={i===mode?"is-active":""} aria-pressed={i===mode} key={t} onClick={()=>setMode(i)}>{t}</button>)}</div><span>Vista conceptual · no es actividad real</span></div>
    </div>
   </div>
  </div>
 </section>;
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
    <section id="tecnologias" className="pf-section pf-tech-stage">
      <div className="pf-section-kicker pf-tech-kicker" data-motion="rise">
        <span>03</span>
        <i /> Herramientas
      </div>
      <div className="pf-section-heading pf-tech-heading">
        <h2><span data-motion="heading">Así doy forma</span><br/><em data-motion="heading">a mis ideas.</em></h2>
        <p data-motion="rise">Tecnologías y herramientas con las que construyo y exploro proyectos digitales.</p>
      </div>
      <div className="pf-tech-progress" data-motion="line" aria-hidden="true"><i/></div>
      <div className="pf-tech-list">
        {groups.map((group) => (
          <article key={group.label} className="pf-tech-item pf-glass" data-motion="card" data-glass>
            <div className="pf-tech-title">
              <span>{group.label}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="pf-tech-tags">
              {group.tags.map((tag) => (
                <span key={tag} className="pf-tech-chip">{tag}</span>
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
      <div className="pf-contact-inner pf-glass" data-glass>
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
    const obs=new IntersectionObserver(entries=>{
      for(const entry of entries) entry.target.classList.toggle("pf-visible",entry.isIntersecting);
    },{threshold:0});
    document.querySelectorAll<HTMLElement>(".pf-section:not(.pf-story):not(.pf-tech-stage)").forEach(el=>{
      const rect=el.getBoundingClientRect();el.classList.add("pf-reveal");
      el.classList.toggle("pf-visible",rect.top<window.innerHeight&&rect.bottom>0);obs.observe(el);
    });
    const heroObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>entry.target.classList.toggle("pf-hero-offscreen",!entry.isIntersecting));
    },{threshold:0});
    document.querySelectorAll(".pf-hero").forEach(el=>heroObserver.observe(el));
    const motion=new IntersectionObserver(entries=>{
      for(const entry of entries){
        entry.target.classList.toggle("pf-motion-in",entry.isIntersecting);
      }
    },{threshold:0});
    document.querySelectorAll<HTMLElement>("[data-motion]").forEach(el=>{
      const rect=el.getBoundingClientRect();
      el.classList.add("pf-motion-pending");
      el.classList.toggle("pf-motion-in",rect.top<window.innerHeight&&rect.bottom>0);
      motion.observe(el);
    });
    const glassEls=Array.from(document.querySelectorAll<HTMLElement>("[data-glass]"));
    const position=(event:PointerEvent)=>{
      if(event.pointerType!=="mouse")return;
      const el=event.currentTarget as HTMLElement;
      const rect=el.getBoundingClientRect();
      el.style.setProperty("--glass-x",((event.clientX-rect.left)/rect.width*100)+"%");
      el.style.setProperty("--glass-y",((event.clientY-rect.top)/rect.height*100)+"%");
      el.classList.add("pf-glass-active");
    };
    const reset=(event:PointerEvent)=>(event.currentTarget as HTMLElement).classList.remove("pf-glass-active");
    glassEls.forEach(el=>{el.addEventListener("pointermove",position,{passive:true});el.addEventListener("pointerleave",reset,{passive:true})});
    return ()=>{obs.disconnect();heroObserver.disconnect();motion.disconnect();glassEls.forEach(el=>{el.removeEventListener("pointermove",position);el.removeEventListener("pointerleave",reset)})};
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
            <section id="top" className="pf-hero pf-hero-v5">
              <span id="top:blackcrown" className="pf-legacy-anchor" aria-hidden="true"/>
              <div className="pf-hero-copy">
                <div className="pf-eyebrow pf-hero-eyebrow"><span className="pf-status-dot"/> GTNN / DESARROLLO INDEPENDIENTE</div>
                <h1><span className="pf-hero-line">Creo interfaces.</span><br/><em className="pf-hero-line">Desarrollo<br/>productos<span>.</span></em></h1>
                <p className="pf-hero-description">Soy Gtnn. Diseño y construyo experiencias digitales, desde una idea hasta un producto que se puede utilizar.</p>
                <div className="pf-hero-actions"><a className="pf-button pf-button-primary" href="#proyectos">Explorar mi trabajo <ArrowDown size={17}/></a><a className="pf-button pf-button-secondary" href="#sobre-mi">Sobre mí <ArrowUpRight size={16}/></a></div>
              </div>
              <PixelField/>
              <div className="pf-hero-rule" aria-hidden="true"><span>PORTFOLIO / 2026</span><span>DESPLÁZATE PARA EXPLORAR ↓</span></div>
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
