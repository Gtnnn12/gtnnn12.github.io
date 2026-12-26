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

const chapters = [
 {n:"01",title:"Un lugar para tu gente.",desc:"Vertex nace para acercar la comunicación digital a los grupos de amigos y las comunidades.",label:"LA IDEA"},
 {n:"02",title:"La interfaz también importa.",desc:"Diseño de interfaces, personalización y una app de escritorio pensada para sentirse cercana.",label:"EL PRODUCTO"},
 {n:"03",title:"De la idea al lanzamiento.",desc:"Web y sistema de cuentas en desarrollo. Explora el sitio oficial para seguir las novedades.",label:"EN DESARROLLO"},
];
function VertexStory({detail=false}:{detail?:boolean}){
 const [active,setActive]=useState(0);
 useEffect(()=>{
  const section=document.getElementById("proyectos");
  if(!section)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced)return;
  let frame=0; const update=()=>{
   frame=0;
   const box=section.getBoundingClientRect();const distance=Math.max(1,box.height-window.innerHeight);
   if(window.innerWidth<=720)return;
   const progress=Math.max(0,Math.min(1,-box.top/distance));
   section.style.setProperty("--progress",String(progress));
   const next=Math.min(2,Math.floor(progress*3));setActive(old=>old===next?old:next);
  };
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);
  return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);if(frame)cancelAnimationFrame(frame)};
 },[]);
 function choose(n:number){setActive(n); const section=document.getElementById("proyectos");if(section&&window.innerWidth>720&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const top=section.getBoundingClientRect().top+window.scrollY;const distance=Math.max(1,section.offsetHeight-window.innerHeight);window.scrollTo({top:top+distance*(n===2?.94:(n+.15)/3),behavior:"smooth"})}}
 return <section id="proyectos" className="pf-section pf-project-section pf-story" data-active={active}>
  <div className="pf-story-stick">
   <div className="pf-story-top"><span><i/> PROYECTO DESTACADO / 01</span><span>VERTEX — CASO DE ESTUDIO</span></div>
   <div className="pf-story-grid">
    <div className="pf-story-copy"><div className="pf-project-state"><span className="pf-status-dot"/> En desarrollo</div><p className="pf-story-index">{chapters[active]!.n} / 03 <span>{chapters[active]!.label}</span></p><div className="pf-chapter-copy" key={active}><h2>{chapters[active]!.title}</h2><p>{chapters[active]!.desc}</p></div><div className="pf-story-actions"><a className="pf-button pf-button-primary" href={vertex} target="_blank" rel="noreferrer">Visitar Vertex <ArrowUpRight size={17}/></a>{!detail&&<a className="pf-textlink" href="/vertex">Más sobre el proyecto <ArrowRightIcon/></a>}</div></div>
    <div className="pf-film pf-glass" data-glass aria-label="Composición visual de Vertex, ilustración del concepto de producto">
      <div className="pf-film-label"><span><i/> vertex.</span><span>CONCEPTO VISUAL — 0{active+1}</span></div>
      <div className="pf-film-inner">
       <div className="pf-scene pf-scene-0" aria-hidden={active!==0}><div className="pf-poster-shape pf-poster-a"/><div className="pf-poster-shape pf-poster-b"/><div className="pf-scene-title"><span>Haz sitio</span><span>para tu</span><strong>gente.</strong></div><span className="pf-small-stamp">COMUNICACIÓN<br/>Y COMUNIDAD</span></div>
       <div className="pf-scene pf-scene-1" aria-hidden={active!==1}><span className="pf-scene-label">CONCEPTO · NO ES UNA CAPTURA</span><div className="pf-social-stack"><div className="pf-bubble pf-bubble-1"><span className="pf-dot-avatar">A</span><div><b>Conversaciones</b><small>La gente, en el centro.</small></div></div><div className="pf-bubble pf-bubble-2"><span className="pf-dot-avatar">#</span><div><b>Comunidades</b><small>Espacios compartidos.</small></div></div><div className="pf-bubble pf-bubble-3"><span className="pf-dot-avatar">♫</span><div><b>Salas de voz</b><small>Momentos en compañía.</small></div></div></div></div>
       <div className="pf-scene pf-scene-2" aria-hidden={active!==2}><div className="pf-scene-3copy"><span>DESARROLLO INDEPENDIENTE</span><h3>De la idea.<br/>A la realidad<span>.</span></h3><div className="pf-story-taglist"><span>React</span><span>TypeScript</span><span>Electron</span><span>Node.js</span></div></div><div className="pf-ribbon" /></div>
      </div>
      <div className="pf-film-bottom"><span>VERTEX / 2026</span><div className="pf-film-controls" role="group" aria-label="Capítulos de Vertex">{chapters.map((c,i)=><button type="button" className={i===active?"is-active":""} key={c.n} onClick={()=>choose(i)} aria-pressed={i===active} aria-label={c.label}>{c.n}</button>)}</div><span className="pf-film-count">0{active+1}:03</span></div>
    </div>
   </div>
   <div className="pf-story-bottom"><div className="pf-story-progress"><i/></div><span>Desplázate para explorar</span></div>
  </div>
 </section>;
}
function ArrowRightIcon(){return <ArrowUpRight size={15}/>}
function Project({detail=false}:{detail?:boolean}){return <VertexStory detail={detail}/>}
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
            <section id="top" className="pf-hero">
              <span id="top:blackcrown" className="pf-legacy-anchor" aria-hidden="true" />
              <div className="pf-hero-copy">
                <div className="pf-eyebrow pf-hero-eyebrow">
                  <span className="pf-status-dot" /> GTNN / PORTFOLIO <span className="pf-hero-location">DESARROLLO INDEPENDIENTE</span>
                </div>
                <h1>
                  <span className="pf-hero-line">Hola, soy Gtnn.</span><br/><em className="pf-hero-line">Creo productos<br className="pf-hero-break"/> digitales<span>.</span></em>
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
              <div className="pf-hero-object pf-glass" data-glass aria-hidden="true"><div className="pf-object-top"><span>GTNN / WORKROOM</span><span>2026</span></div><div className="pf-object-plane pf-plane-1"><span>01 / IDEA</span><strong>IDEA.</strong></div><div className="pf-object-plane pf-plane-2"><span>02 / DISEÑO</span><strong>DISEÑO.</strong></div><div className="pf-object-plane pf-plane-3"><span>03 / CÓDIGO</span><strong>CÓDIGO.</strong></div><div className="pf-object-bottom"><span>CREANDO EN INDEPENDIENTE</span><ArrowUpRight size={15}/></div></div>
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
