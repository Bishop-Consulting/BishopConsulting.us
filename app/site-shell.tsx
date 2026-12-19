'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, Menu, Search, X } from 'lucide-react';
import ConsultationModal, { ConsultationButton, ConsultationContext } from './consultation-modal';
import VendorMark from './vendor-mark';
import { directory, industryPages, specialties } from './directory';
import { breadcrumb, pages } from './seo';

const legacy: Record<string, string> = {
  '#about': '/about/', '#location': '/about/#service-areas',
  '#solutions': '/#services', '#insights': '/client-success/',
  '#agentic': '/agentic-workflow-optimization/', '#industries': '/#services',
  '#approach': '/about/#approach'
};

function Brand() {
  return <Link className="brand" href="/" aria-label="Bishop Consulting home">
    <Image src="/assets/bishop-consulting.png" width={4280} height={432} alt="Bishop Consulting" />
  </Link>;
}

export default function SiteShell({children}: {children: React.ReactNode}) {
  const path = usePathname();
  const slug = path.split('/')[1];
  const industry = industryPages.find(([id]) => id === slug);
  const page = path !== '/' && pages.find(p => p.path === (path.endsWith('/') ? path : path + '/'));
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState('');
  const [query, setQuery] = useState('');
  const header = useRef<HTMLElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const consultation = useRef<HTMLDialogElement>(null);
  const quote = useRef<HTMLDialogElement>(null);
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = directory.filter(([,name,tags]) =>
    words.every(word => (name + ' ' + tags).toLowerCase().includes(word)));

  function closeMenus() {
    setDropdown('');
    setMobile(false);
  }

  useEffect(() => {
    closeMenus();
    function forward() {
      const target = legacy[location.hash];
      if (location.pathname === '/' && target) location.replace(target);
    }
    forward();
    window.addEventListener('hashchange', forward);
    return () => window.removeEventListener('hashchange', forward);
  }, [path]);

  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    }
    const bp = matchMedia('(max-width: 1000px)');
    bp.addEventListener('change', closeMenus);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      bp.removeEventListener('change', closeMenus);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  function openDialog(dialog: HTMLDialogElement | null) {
    if (mobile) header.current?.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus();
    closeMenus();
    search.current?.close();
    setQuery('');
    dialog?.showModal();
    dialog?.querySelector<HTMLInputElement>('input:not([type=hidden]):not([tabindex="-1"])')?.focus({preventScroll:true});
    if (dialog) dialog.scrollTop = 0;
  }

  function dropdownMenu(name: string, entries: string[][], current: boolean) {
    const open = dropdown === name;
    const id = name.toLowerCase() + '-options';
    return <div className="nav-menu">
      <button className="nav-toggle" aria-controls={id} aria-expanded={open}
        aria-current={current ? 'true' : undefined}
        onClick={() => setDropdown(open ? '' : name)}>
        {name} <ChevronDown aria-hidden="true" />
      </button>
      <div className="nav-options" id={id} hidden={!open}>
        {entries.map(([key, label]) => <Link key={key} href={'/' + key + '/'}>{label}</Link>)}
      </div>
    </div>;
  }

  return <>
    {page && <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb(page.path, page.title)) }} />}
    <a className="skip" href="#main">Skip to content</a>
    <svg className="symbols" aria-hidden="true">
      <symbol id="arrow" viewBox="0 0 24 24"><path d="M2 12h19m-7-7 7 7-7 7"/></symbol>
    </svg>
    <header ref={header} onClick={e => {
      if ((e.target as Element).closest('a')) closeMenus();
    }} onKeyDown={e => {
      if (e.key === 'Escape') {
        header.current?.querySelector<HTMLButtonElement>(dropdown ? '.nav-toggle[aria-expanded=true]' : '.mobile-toggle')?.focus();
        if (dropdown) setDropdown('');
        else closeMenus();
      }
    }} onFocus={e => {
      if (e.target.matches(':focus-visible') && !e.target.closest('.nav-menu')?.querySelector('[aria-expanded=true]')) setDropdown('');
    }}>
      <div className="wrap masthead">
        <Brand />
        <button className="mobile-toggle" aria-expanded={mobile} aria-controls="navigation"
          onClick={() => mobile ? closeMenus() : setMobile(true)}><Menu aria-hidden="true" />Menu</button>
        <nav id="navigation" aria-label="Main" className={mobile ? 'expanded' : ''}>
          {dropdownMenu('Services', specialties, specialties.some(([id]) => id === slug) ||
            ['workflow-assessment','process-automation','ai-implementation','business-reporting'].includes(slug))}
          <Link href="/client-success/" aria-current={slug === 'client-success' || undefined}>Client success</Link>
          <Link href="/about/" aria-current={slug === 'about' || undefined}>About us</Link>
          <button className="search-button" aria-label="Search" onClick={() => openDialog(search.current)}><Search /></button>
          <button className="button" onClick={() => openDialog(consultation.current)}>Request a consultation</button>
        </nav>
      </div>
    </header>
    <ConsultationContext.Provider value={() => openDialog(consultation.current)}>
    <main id="main">
      {children}
      {path === '/' ? (
        <section className="quote-banner" id="contact" aria-labelledby="quote-heading">
          <div className="wrap">
            <h2 id="quote-heading">Free project quotes</h2>
            <p>Tell us what you want to improve and what software you use. We’ll outline the work and estimated cost before you decide.</p>
            <button type="button" className="button" aria-haspopup="dialog" onClick={() => openDialog(quote.current)}>
              Request a free quote <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <ConsultationModal dialog={quote} quote />
        </section>
      ) : !['agentic-workflow-optimization', 'crm'].includes(slug) && <section className="contact-strip" id="contact">
        <div className="wrap">
          <h2>Talk with a consultant</h2>
          <ConsultationButton />
        </div>
      </section>}
    </main>
    </ConsultationContext.Provider>
    <footer>
      <div className="wrap">
        <div className="footer-row">
          <div className="footer-contact">
            <Brand />
            <a href="mailto:service@bishopconsulting.us">service@bishopconsulting.us</a>
            <div className="social-links">
              <a href="https://www.instagram.com/bishopconsultingllc/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://x.com/bishopITconsult" target="_blank" rel="noreferrer">X</a>
              <a href="https://www.linkedin.com/company/bishop-consulting-us/posts/?viewAsMember=true" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <div id="locations">
            <h2>Service areas</h2>
            <Link href="/about/#service-areas">Tennessee and Texas</Link>
            <p>Remote consultations available</p>
          </div>
          <div className="footer-links">
            <h2>Company</h2>
            <Link href="/about/">About us</Link>
            <Link href="/client-success/">Client success</Link>
          </div>
          <div id="certifications">
            <h2>Consultant certifications</h2>
            <div className="footer-badges">
              <a href="https://www.credly.com/org/sap/badge/sap-certified-sap-s-4hana-cloud-private-edition-fin">
                <VendorMark size={88} alt="SAP S/4HANA Cloud Private Edition, Financial Accounting" fallback="/assets/sap.png"
                  src="https://images.credly.com/images/2f8546cc-c164-406e-acd6-e128bc37d62a/blob" />
              </a>
              <Image src="/assets/oracle.png" alt="Oracle" width={142} height={18} />
              <Image src="/assets/quickbooks.png" alt="Intuit QuickBooks" width={166} height={42} />
            </div>
          </div>
        </div>
        <div className="legal">
          <small>© {new Date().getFullYear()} Bishop Consulting. All rights reserved.</small>
          <a href="#home">Back to top <ArrowUp /></a>
        </div>
      </div>
    </footer>
    <ConsultationModal dialog={consultation} industry={industry?.[1]} />
    <dialog id="search" ref={search} aria-labelledby="search-title">
      <div className="dialog-tools"><button className="dismiss" aria-label="Close search" onClick={() => search.current?.close()}><X /></button></div>
      <h2 id="search-title">Search Bishop Consulting</h2>
      <input type="search" placeholder="Search services, industries and more" aria-label="Search this site"
        value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault();
            search.current?.querySelector<HTMLElement>('.results > :first-child')?.click();
          }
        }} />
      <div className="results" aria-live="polite">
        {!matches.length && 'No matches. Try a service, industry or location.'}
        {matches.map(([url, label]) => url === 'consultation'
          ? <button key={url} onClick={() => openDialog(consultation.current)}>{label}<ArrowRight /></button>
          : <Link key={url} href={url} onClick={() => search.current?.close()}>{label}<ArrowRight /></Link>)}
      </div>
    </dialog>
  </>;
}
