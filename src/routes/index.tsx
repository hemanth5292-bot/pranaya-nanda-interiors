import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, Menu, Plus, Box, Sun, Layers, PenTool, Image } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { categories, projects, filterProjects, resolveCategory } from '@/lib/portfolio';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { category?: string } => typeof search['category'] === 'string' ? { category: search['category'] } : {},
  head: () => ({
    meta: [
      { title: 'Pranaya Nanda | Complete Home Interior Design & Execution in Kerala' },
      { name: 'description', content: 'Explore complete home interior design by Pranaya Nanda across Kerala, from concepts and 3D visualisation to material selection and interior execution.' },
      { name: 'author', content: 'Pranaya Nanda' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'googlebot', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { property: 'og:title', content: 'Pranaya Nanda | Complete Home Interior Design & Execution in Kerala' },
      { property: 'og:description', content: 'Complete residential interior design and execution by Pranaya Nanda for homes across Kerala.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://pranaya-nanda-interiors.hemanth5292.workers.dev/' },
      { property: 'og:site_name', content: 'Pranaya Nanda Interiors' },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Pranaya Nanda | Complete Home Interior Design & Execution in Kerala' },
      { name: 'twitter:description', content: 'Residential interior design concepts and 3D visualisation by Pranaya Nanda for homes across Kerala, including Kochi, Thrissur and Kannur.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://pranaya-nanda-interiors.hemanth5292.workers.dev/' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Pranaya Nanda',
          jobTitle: 'Interior Designer',
          url: 'https://pranaya-nanda-interiors.hemanth5292.workers.dev/',
          knowsAbout: ['Interior design', 'Residential interior design', '3D visualisation', 'Interior execution']
        })
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Complete home interior design and execution',
          serviceType: 'Residential interior design, 3D visualisation and interior execution',
          provider: {
            '@type': 'Person',
            name: 'Pranaya Nanda',
            url: 'https://pranaya-nanda-interiors.hemanth5292.workers.dev/'
          },
          areaServed: { '@type': 'AdministrativeArea', name: 'Kerala, India' },
          description: 'Complete residential interior solutions across Kerala, including design concepts, 3D visualisation, material and finish selection, and interior execution.'
        })
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does Pranaya Nanda Interiors focus on?',
              acceptedAnswer: { '@type': 'Answer', text: 'Pranaya Nanda offers complete residential interior solutions, from design concepts and 3D visualisation to material and finish selection and interior execution.' }
            },
            {
              '@type': 'Question',
              name: 'Where does Pranaya Nanda offer interior design services?',
              acceptedAnswer: { '@type': 'Answer', text: 'Interior design and execution services are available for homes across Kerala, including Kochi, Thrissur and Kannur.' }
            },
            {
              '@type': 'Question',
              name: 'Are the images shown in the portfolio completed client projects?',
              acceptedAnswer: { '@type': 'Answer', text: 'No. The images are illustrative interior concept samples and are not presented as completed client projects.' }
            },
            {
              '@type': 'Question',
              name: 'What kinds of home spaces are featured?',
              acceptedAnswer: { '@type': 'Answer', text: 'The illustrative concepts include living rooms, bedrooms, kitchens and other residential spaces.' }
            }
          ]
        })
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Pranaya Nanda Interiors',
          url: 'https://pranaya-nanda-interiors.hemanth5292.workers.dev/',
          inLanguage: 'en-IN'
        })
      }
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = resolveCategory(category);
  const visibleProjects = filterProjects(activeCategory);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setHydrated(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    rootRef.current?.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [activeCategory]);
  const selectedProject = projects.find(project => project.id === selected);
  const moveImage = (direction: number) => {
    const index = projects.findIndex(project => project.id === selected);
    setSelected(projects[(index + direction + projects.length) % projects.length]?.id ?? null);
  };
  const links = <><a href="#work" onClick={() => setMobileOpen(false)}>Selected Work</a><a href="#services" onClick={() => setMobileOpen(false)}>Services</a><a href="#about" onClick={() => setMobileOpen(false)}>The Studio</a><a href="#approach" onClick={() => setMobileOpen(false)}>Our Approach</a><a href="#faq" onClick={() => setMobileOpen(false)}>FAQs</a><a href="#contact" className="nav-enquire" onClick={() => setMobileOpen(false)}>Enquire <ArrowUpRight size={17}/></a></>;
  return (
    <div className="portfolio" ref={rootRef} data-portfolio-version="2" data-hydrated={hydrated ? 'true' : 'false'}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header"><div className="header-inner wrap">
        <a href="#" className="wordmark" aria-label="Pranaya Nanda home"><span className="wordmark-line"><img className="brand-mark" src="/pranaya-mark.svg" alt="" />PRANAYA <i>NANDA</i></span><small>INTERIORS & SPATIAL STORIES</small></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <button className="mobile-toggle" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu size={24}/></button>
      </div></header>
      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}><DialogContent className="mobile-menu"><DialogTitle>Pranaya Nanda</DialogTitle><DialogDescription>Interiors & spatial stories</DialogDescription><nav aria-label="Mobile navigation">{links}</nav><p>Thoughtful spaces.<br/><em>Timeless stories.</em></p></DialogContent></Dialog>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-render" src={projects[0]?.image} alt={projects[0]?.alt} fetchPriority="high" width={1472} height={1104}/>
          <div className="hero-shade"/>
          <div className="hero-top wrap"><p className="eyebrow">HOME INTERIOR DESIGN · ACROSS KERALA</p><span className="hero-edition">THE ART OF LIVING WELL</span></div>
          <div className="hero-content wrap"><div><p className="hero-kicker">SPACES WITH SOUL</p><h1 id="hero-title">Pranaya<br/><em>Nanda.</em></h1></div><div className="hero-position"><p>Thoughtful spaces.<br/>Made personal.</p><span>Thoughtful interior design for homes across Kerala.</span><div className="hero-actions"><a className="solid-button" href="#work">Explore Projects <ArrowUpRight size={20}/></a><a className="hero-enquire" href="#contact">Enquire <ArrowUpRight size={18}/></a></div></div></div>
          <div className="hero-bottom wrap"><a href="#work" className="scroll-link"><ArrowDown size={17}/> DISCOVER THE COLLECTION</a><p>01 — A STUDY IN WARMTH <span>Illustrative render</span></p></div>
        </section>
        <section className="intro-section wrap" data-reveal><p className="eyebrow"><span className="index-number">01</span> THE PHILOSOPHY</p><div><h2>Not just a space.<br/><em>A way of feeling.</em></h2><p>A quiet balance of beauty and purpose. Thoughtful proportions, material choices and practical ideas that make everyday spaces feel personal.</p></div><span className="editorial-symbol" aria-hidden="true">✳</span></section>
        <section id="work" className="work-section wrap" aria-labelledby="work-title">
          <div className="section-heading" data-reveal><div><p className="eyebrow">02 / THE COLLECTION</p><h2 id="work-title">Selected <em>work.</em></h2></div><p>Different spaces. One considered approach.<br/>Explore illustrative interior concepts and design directions.</p></div>
          <div className="filter-row" aria-label="Project categories">{categories.map(item => <button key={item} aria-pressed={item === activeCategory} className={item === activeCategory ? 'filter active' : 'filter'} onClick={() => navigate({ search: item === 'All Projects' ? {} : { category: item }, replace: true, resetScroll: false })}>{item}<sup>{String(filterProjects(item).length).padStart(2,'0')}</sup></button>)}</div>
          <div className="project-grid" aria-live="polite">{visibleProjects.map((project, index) => <article className={`project-card project-${project.id}`} key={project.id} data-reveal>
            <button className="project-image" onClick={() => setSelected(project.id)} aria-label={`View ${project.title}`}><img loading="lazy" width={1472} height={1104} src={project.image} alt={project.alt}/><span className="image-index">{String(index + 1).padStart(2,'0')} / THE COLLECTION</span><span className="view-image"><ArrowUpRight size={25}/><span>EXPLORE SPACE</span></span></button>
            <div className="project-caption"><div><p>{project.category}</p><h3>{project.title}</h3></div><button className="project-arrow" aria-label={`Open ${project.title}`} onClick={() => setSelected(project.id)}><ArrowUpRight size={27} strokeWidth={1}/></button></div>
          </article>)}</div>
          <div className="collection-note"><p>Images and titles are illustrative layout samples, not Pranaya’s actual project work.</p><span>THOUGHTFULLY COMPOSED. BEAUTIFULLY LIVED.</span></div>
        </section>
        <section id="services" className="approach-section wrap" aria-labelledby="services-title"><div className="section-heading" data-reveal><div><p className="eyebrow">03 / DESIGN SERVICES</p><h2 id="services-title">A clear idea.<br/><em>Beautifully planned.</em></h2></div><p>Complete home interior solutions across Kerala, from the first design concept and 3D visualisation to material selection and on-site execution.</p></div><div className="approach-grid"><div className="approach-card" data-reveal><span>01</span><Plus size={18} strokeWidth={1}/><h3>Complete home interiors.</h3><p>Interior design and execution for living rooms, bedrooms, kitchens and other residential spaces.</p></div><div className="approach-card" data-reveal><span>02</span><Plus size={18} strokeWidth={1}/><h3>Design & material selection.</h3><p>Bring layouts, materials, colours, textures and lighting together in a cohesive interior design.</p></div><div className="approach-card" data-reveal><span>03</span><Plus size={18} strokeWidth={1}/><h3>3D visualisation & execution.</h3><p>Explore your proposed interiors through 3D views, then bring the approved design to life through interior execution.</p></div></div><div className="collection-note"><p>From concept to completion, get in touch to discuss the design and execution requirements for your home.</p><span>KERALA · KOCHI · THRISSUR · KANNUR</span></div></section>
        <section id="about" className="about-section" aria-labelledby="about-title"><div className="wrap about-inner">
          <div className="about-image" data-reveal><div className="about-frame"><img src={projects[3]?.image} alt={projects[3]?.alt} loading="lazy" width={1472} height={1104}/><span className="image-index">THE BEAUTY OF A QUIET CORNER</span></div><p>Material. Light. A moment of stillness. <span>Illustrative render</span></p></div>
          <div className="about-copy" data-reveal><p className="eyebrow">04 / BEHIND THE SPACES</p><h2 id="about-title">A personal<br/>perspective.<br/><em>A lasting feeling.</em></h2><p className="about-lead">A space should be more than beautiful.<br/>It should feel like it belongs to you.</p><p>This portfolio brings together a love for warm materials, thoughtful proportions, and the subtle details that make an interior feel complete.</p><div className="signature">Pranaya Nanda<span>INTERIOR DESIGNER</span></div><a className="text-link" href="#contact">Let’s talk about your space <ArrowUpRight size={19}/></a><p className="draft-note">Design statement preview. Pranaya’s personal story will be added here.</p></div>
        </div></section>
        <section id="approach" className="approach-section wrap" aria-labelledby="approach-title"><div className="section-heading" data-reveal><div><p className="eyebrow">05 / THE DESIGN LANGUAGE</p><h2 id="approach-title">Considered.<br/><em>From the beginning.</em></h2></div><p>Complete interior design and execution for homes across Kerala, including Kochi, Thrissur and Kannur.</p></div><div className="approach-grid">{[{number:'01',title:'Listen to the space.',text:'Begin with the way a room is lived in. Its rhythm, its light, and the feeling it should hold.'},{number:'02',title:'Find the balance.',text:'Bring form and function into conversation. Pair natural textures with clear, purposeful proportions.'},{number:'03',title:'Refine the details.',text:'Consider the things that are felt as much as seen. A material junction. A softer light. A quiet finishing touch.'}].map(item => <div className="approach-card" key={item.number} data-reveal><span>{item.number}</span><Plus size={18} strokeWidth={1}/><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></section>
        <section id="faq" className="faq-section wrap" aria-labelledby="faq-title">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">07 / COMMON QUESTIONS</p><h2 id="faq-title">A few things,<br/><em>made clear.</em></h2></div>
            <p>Helpful information about the interior design, visualisation and execution services.</p>
          </div>
          <div className="faq-list">
            <details><summary>What does Pranaya Nanda Interiors focus on?</summary><p>Pranaya Nanda offers complete residential interior solutions, from design concepts and 3D visualisation to material and finish selection and interior execution.</p></details>
            <details><summary>Where does Pranaya Nanda offer interior design services?</summary><p>Interior design and execution services are available for homes across Kerala, including Kochi, Thrissur and Kannur.</p></details>
            <details><summary>Are the images shown in the portfolio completed client projects?</summary><p>No. The images are illustrative interior concept samples and are not presented as completed client projects.</p></details>
            <details><summary>What kinds of home spaces are featured?</summary><p>The illustrative concepts include living rooms, bedrooms, kitchens and other residential spaces.</p></details>
          </div>
        </section>
        <section className="tools-section" aria-labelledby="tools-title"><div className="wrap"><div className="tools-heading" data-reveal><p className="eyebrow">06 / THE CREATIVE TOOLKIT</p><h2 id="tools-title">Imagination, made <em>tangible.</em></h2><p>Explore residential interior design concepts and 3D visualisation for your home.</p></div><div className="tools-grid">{[{name:'3ds Max',detail:'3D MODELLING',icon:Box},{name:'V-Ray',detail:'VISUALISATION',icon:Sun},{name:'Corona Renderer',detail:'RENDERING',icon:Layers},{name:'AutoCAD',detail:'DESIGN SOFTWARE',icon:PenTool},{name:'Photoshop',detail:'POST-PRODUCTION',icon:Image}].map(tool => <div className="tool" key={tool.name}><tool.icon size={29} strokeWidth={1}/><h3>{tool.name}</h3><span>{tool.detail}</span></div>)}</div></div></section>
        <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="wrap"><div className="contact-heading" data-reveal><p className="eyebrow">08 / YOUR NEXT CHAPTER</p><h2 id="contact-title">Great spaces begin<br/>with a <em>conversation.</em></h2><ArrowUpRight className="contact-symbol" strokeWidth={0.6}/></div><div className="contact-bottom"><div><p>Have a space in mind?<br/>Start with a design conversation.</p><span>EMAIL OR CALL PRANAYA DIRECTLY</span></div><div className="contact-placeholder"><p><span>EMAIL</span><a className="contact-link" href="mailto:pranayananda.96@gmail.com">pranayananda.96@gmail.com</a><ArrowUpRight size={19}/></p><p><span>PHONE</span><a className="contact-link" href="tel:+917025024336">+91 70250 24336</a><ArrowUpRight size={19}/></p><small>For complete home interior design and execution enquiries across Kerala, email or call Pranaya directly.</small></div></div></div></section>
      </main>
      <footer className="site-footer"><div className="wrap"><div className="footer-top"><a href="#" className="wordmark" aria-label="Pranaya Nanda back to top"><span>PRANAYA <i>NANDA</i></span><small>INTERIORS & SPATIAL STORIES</small></a><p>Thoughtfully designed.<br/><em>Beautifully lived.</em></p><a className="footer-top-link" href="#">Back to top <ArrowUpRight size={18}/></a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Pranaya Nanda. All rights reserved.</p><nav aria-label="Footer navigation"><a href="#work">Selected Work</a><a href="#services">Services</a><a href="#about">The Studio</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></nav><span>SPACES WITH SOUL.</span></div></div></footer>
      <Dialog open={!!selectedProject} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="lightbox" onKeyDown={event => { if (event.key === 'ArrowRight') moveImage(1); if (event.key === 'ArrowLeft') moveImage(-1); }}>
        <div className="lightbox-heading"><p className="eyebrow">THE COLLECTION / {selectedProject?.category}</p><DialogTitle>{selectedProject?.title ?? 'View space'}</DialogTitle><DialogDescription>Illustrative render, not an actual project. Use the arrows to explore or Escape to close.</DialogDescription></div>
        {selectedProject && <img src={selectedProject.image} alt={selectedProject.alt} width={1472} height={1104}/>}
        <div className="lightbox-controls"><button aria-label="Previous image" onClick={() => moveImage(-1)}><ArrowLeft size={20}/> Previous</button><span>{String(projects.findIndex(project => project.id === selected) + 1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span><button aria-label="Next image" onClick={() => moveImage(1)}>Next <ArrowRight size={20}/></button></div>
      </DialogContent></Dialog>
    </div>
  );
}