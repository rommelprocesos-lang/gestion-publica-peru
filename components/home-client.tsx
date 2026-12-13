"use client";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, FileText, Landmark, Scale, Workflow, BarChart3, ShieldCheck, Search, Download, Users, Lightbulb } from "lucide-react";
const areas = [
 {icon:Landmark,title:"Modernización de la gestión pública",desc:"Políticas, sistemas administrativos, organización y mejora de la gestión institucional."},
 {icon:BarChart3,title:"Planeamiento estratégico",desc:"PEI, POI, indicadores, seguimiento, evaluación y articulación de planes."},
 {icon:Workflow,title:"Gestión por procesos",desc:"Diseño, documentación, medición y mejora continua de procesos institucionales."},
 {icon:Scale,title:"Normativa e instrumentos de gestión",desc:"Directivas, lineamientos, procedimientos y documentos de gestión pública."},
 {icon:ShieldCheck,title:"Integridad y control",desc:"Integridad pública, control interno, gestión de riesgos y transparencia."},
 {icon:Users,title:"Gestión del talento y servicios",desc:"Organización del trabajo, capacidades y orientación a resultados para la ciudadanía."}
];
const articles=[
 {tag:"Modernización",date:"Análisis técnico",title:"La gestión por procesos como herramienta para generar valor público",desc:"Claves para orientar el funcionamiento institucional a resultados y servicios que respondan a las necesidades de la ciudadanía."},
 {tag:"Planeamiento",date:"Guía práctica",title:"Articulación entre el PEI y el POI: de los objetivos a las actividades",desc:"Criterios para asegurar consistencia entre la estrategia institucional, la programación operativa y el presupuesto."},
 {tag:"Gestión institucional",date:"Documento de trabajo",title:"Documentos normativos: criterios para su formulación y actualización",desc:"Elementos esenciales para ordenar el ciclo de elaboración, revisión, aprobación y difusión de documentos normativos."}
];
export function HomeClient(){
 return <main>
  <section className="hero"><motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} style={{position:"relative",zIndex:1}}>
   <div className="eyebrow">Conocimiento especializado · Gestión pública peruana</div>
   <h1>Ideas que mejoran<br/><span>la gestión pública.</span></h1>
   <p className="hero-copy">Un espacio de conocimiento, análisis y herramientas prácticas para profesionales y servidores públicos comprometidos con instituciones más eficaces, íntegras y orientadas a resultados.</p>
   <div className="hero-actions"><a className="btn-primary" href="#especialidades">Explorar contenidos <ArrowRight size={17}/></a><a className="btn-outline" href="#recursos">Biblioteca de recursos <BookOpen size={17}/></a></div>
   <div className="hero-note">MODERNIZACIÓN · PLANEAMIENTO · PROCESOS · MEJORA INSTITUCIONAL</div>
  </motion.div></section>
  <section className="section" id="especialidades"><div className="container">
   <div className="section-head"><div><div className="section-kicker">Áreas de especialización</div><h2 className="section-title">Conocimiento aplicado a la gestión</h2><p className="section-desc">Contenidos técnicos para fortalecer capacidades y mejorar la toma de decisiones en las entidades públicas.</p></div></div>
   <div className="grid-areas">{areas.map((a,i)=><motion.article className="area-card" key={a.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><div className="area-icon"><a.icon size={21}/></div><h3>{a.title}</h3><p>{a.desc}</p></motion.article>)}</div>
  </div></section>
  <section className="section section-soft" id="publicaciones"><div className="container">
   <div className="section-head"><div><div className="section-kicker">Ideas y análisis</div><h2 className="section-title">Publicaciones recientes</h2><p className="section-desc">Reflexiones, orientaciones y herramientas para abordar desafíos concretos de la gestión pública.</p></div><a className="read-more" href="#recursos">Ver biblioteca <ArrowRight size={14} style={{verticalAlign:"middle"}}/></a></div>
   <div className="article-grid">{articles.map((a,i)=><motion.article className="article-card" key={a.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="article-cover"><small>{a.tag}</small></div><div className="article-body"><div className="article-meta">{a.date} · Lectura técnica</div><h3>{a.title}</h3><p>{a.desc}</p><a className="read-more" href="#recursos">Próximamente <ArrowRight size={13} style={{verticalAlign:"middle"}}/></a></div></motion.article>)}</div>
  </div></section>
  <section className="section" id="recursos"><div className="container"><div className="resource-band"><div><div className="eyebrow">Biblioteca de herramientas</div><h2>Recursos para llevar las ideas a la práctica.</h2><p>Plantillas, matrices, guías y documentos de apoyo para facilitar el trabajo técnico en las entidades públicas.</p></div><a className="btn-primary" href="mailto:contacto@gestionpublicaperu.pe?subject=Solicitud%20de%20recursos">Solicitar recursos <Download size={17}/></a></div></div></section>
  <section className="section section-soft" id="nosotros"><div className="container about-grid"><div><div className="section-kicker">Sobre el proyecto</div><h2 className="section-title">Una comunidad que impulsa mejores instituciones.</h2><p className="section-desc">Gestión Pública Perú es una iniciativa independiente de difusión de conocimiento especializado. Busca conectar experiencia, herramientas y reflexión técnica para contribuir al fortalecimiento de la gestión pública en el país.</p><div className="about-list"><div><Lightbulb size={18}/> Enfoque práctico, técnico y orientado a resultados.</div><div><FileText size={18}/> Contenidos y recursos para el trabajo institucional.</div><div><Users size={18}/> Comunidad de profesionales del sector público.</div></div></div><div className="about-panel"><span>Propósito</span><strong>Conocimiento<br/>que transforma.</strong><span>Gestión pública · Perú</span></div></div></section>
  <section className="newsletter"><h2>Conocimiento útil, sin ruido.</h2><p>Estamos preparando nuevos análisis, guías y herramientas para la comunidad.</p><form className="newsletter-form" onSubmit={e=>{e.preventDefault();window.location.href="mailto:contacto@gestionpublicaperu.pe?subject=Suscripción%20a%20Gestión%20Pública%20Perú"}}><input type="email" placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" required/><button type="submit">Mantenerme informado</button></form></section>
 </main>
}
