import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { projects, categories, filterProjects } from '@/lib/portfolio';

type PageName = 'projects' | 'about' | 'approach' | 'contact';
const nav = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'The Studio' },
  { to: '/approach', label: 'Our Approach' },
  { to: '/contact', label: 'Enquire' },
] as const;

export function PortfolioPage({ page }: { page: PageName }) {
  const [category, setCategory] = useState('All Projects');
  const visibleProjects = filterProjects(category);
  const titles = {
    projects: <>Spaces, thoughtfully <em>collected.</em></>,
    about: <>A personal perspective.<br/><em>A lasting feeling.</em></>,
    approach: <>Considered, from the <em>beginning.</em></>,
    contact: <>Great spaces begin with a <em>conversation.</em></>,
  };
  return <div className="portfolio subpage">
    <header className="site-header"><div className="header-inner wrap">
      <Link to="/" className="wordmark" aria-label="Pranaya Nanda home"><span><img className="brand-mark" src="/pranaya-mark.svg" alt=""/>PRANAYA <i>NANDA</i></span><small>INTERIORS & SPATIAL STORIES</small></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(item=><Link key={item.to} to={item.to} className={item.to===('/'+page)?'nav-current':''}>{item.label}{item.to==='/contact'&&<ArrowUpRight size={16}/>}</Link>)}</nav>
      <details className="subpage-mobile-nav"><summary aria-label="Open navigation">Menu</summary><nav>{nav.map(item=><Link key={item.to} to={item.to}>{item.label}</Link>)}</nav></details>
    </div></header>
    <main id="main" className="subpage-main">
      <div className="subpage-heading wrap"><p className="eyebrow">PRANAYA NANDA / {page.toUpperCase()}</p><h1>{titles[page]}</h1><p className="subpage-intro">{page==='projects'?'A considered collection of interiors, materials and everyday moments.':page==='about'?'An appreciation for warm materials, thoughtful proportions and the details that make a space feel complete.':page==='approach'?'A thoughtful design language shaped by listening, balance and considered details.':'Have a space in mind? Start a conversation about what it could become.'}</p></div>
      {page==='projects' && <section className="subpage-projects wrap">
        <div className="filter-row" aria-label="Filter projects">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}<sup>{filterProjects(c).length.toString().padStart(2,'0')}</sup></button>)}</div>
        <div className="project-grid">{visibleProjects.map((project,index)=><article className="project-card" key={project.id}><div className="project-image"><img src={project.image} alt={project.alt} loading="lazy"/><span className="image-index">{String(index+1).padStart(2,'0')} / THE COLLECTION</span></div><div className="project-caption"><div><p>{project.category}</p><h3>{project.title}</h3></div></div></article>)}</div>
        <p className="collection-note">The existing portfolio images and project descriptions are retained.</p>
      </section>}
      {page==='about' && <section className="subpage-feature wrap"><img src={projects[3]?.image} alt={projects[3]?.alt} loading="lazy"/><div><p className="eyebrow">BEHIND THE SPACES</p><h2>More than beautiful.<br/><em>Made to belong.</em></h2><p>A space should be more than beautiful. It should feel like it belongs to you.</p><p>This portfolio brings together a love for warm materials, thoughtful proportions, and the subtle details that make an interior feel complete.</p><p className="signature">Pranaya Nanda<span>INTERIOR DESIGNER</span></p><small>Personal profile details can be added when supplied by the designer.</small></div></section>}
      {page==='approach' && <section className="subpage-steps wrap">{[{n:'01',t:'Listen to the space.',d:'Begin with the way a room is lived in. Its rhythm, its light, and the feeling it should hold.'},{n:'02',t:'Find the balance.',d:'Bring form and function into conversation. Pair natural textures with clear, purposeful proportions.'},{n:'03',t:'Refine the details.',d:'Consider the things that are felt as much as seen. A material junction. A softer light. A quiet finishing touch.'}].map(x=><article key={x.n}><span>{x.n}</span><h2>{x.t}</h2><p>{x.d}</p></article>)}</section>}
      {page==='contact' && <section className="subpage-contact wrap"><p>Tell a new story.<br/>Make room for something meaningful.</p><a href="mailto:pranayananda.96@gmail.com"><span>EMAIL</span>pranayananda.96@gmail.com<ArrowUpRight/></a><a href="tel:+917025024336"><span>PHONE</span>+91 70250 24336<ArrowUpRight/></a><a className="contact-whatsapp" href="https://wa.me/917025024336?text=Hello%20Pranaya%2C%20I%27d%20like%20to%20discuss%20an%20interior%20design%20project." target="_blank" rel="noopener noreferrer">Start a WhatsApp conversation <ArrowUpRight/></a></section>}
    </main>
    <footer className="site-footer"><div className="wrap"><div className="footer-top"><Link to="/" className="wordmark"><span>PRANAYA <i>NANDA</i></span><small>INTERIORS & SPATIAL STORIES</small></Link><p>Thoughtfully designed.<br/><em>Beautifully lived.</em></p><Link className="footer-top-link" to="/">Back home <ArrowUpRight size={18}/></Link></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Pranaya Nanda. All rights reserved.</p><nav>{nav.slice(0,4).map(item=><Link key={item.to} to={item.to}>{item.label}</Link>)}</nav><span>SPACES WITH SOUL.</span></div></div></footer>
  </div>;
}
