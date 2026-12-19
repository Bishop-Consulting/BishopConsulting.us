'use client';

import Image from 'next/image';
import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './workflow.module.css';

const apps = ['Gmail', 'Salesforce', 'Slack', 'QuickBooks', 'Google Sheets', 'SAP', 'Google Calendar', 'Oracle'];

function Logo({ app, icon = false }: { app: string; icon?: boolean }) {
  const name = icon ? '' : app;
  let symbol: ReactNode;
  switch (app) {
    case 'Gmail':
      symbol = <svg viewBox="0 0 48 36"><path fill="#4285f4" d="M0 8h10v28H3a3 3 0 0 1-3-3Z"/><path fill="#34a853" d="M38 8h10v25a3 3 0 0 1-3 3h-7Z"/><path fill="#ea4335" d="M10 3l14 10L38 3v12L24 25 10 15Z"/><path fill="#c5221f" d="M0 8V5Q1-3 10 3v12Z"/><path fill="#fbbc04" d="M48 8V5Q47-3 38 3v12Z"/></svg>;
      break;
    case 'Slack':
      symbol = <svg viewBox="0 0 40 40">{['#36c5f0','#2eb67d','#ecb22e','#e01e5a'].map((fill,i) => <g key={fill} fill={fill} transform={`rotate(${i*90} 20 20)`}><rect x="1" y="11" width="18" height="8" rx="4"/><path d="M19 9h-4a4 4 0 1 1 4-4Z"/></g>)}</svg>;
      break;
    case 'Google Sheets':
      symbol = <svg viewBox="0 0 40 40"><path fill="#0f9d58" d="M8 0h15l12 12v25q0 3-3 3H8q-3 0-3-3V3q0-3 3-3"/><path fill="#87ceac" d="M23 0v12h12Z"/><path stroke="white" strokeWidth="1.7" d="M12 18h16v13H12Zm7 0v13m-7-9h16m-16 4h16"/></svg>;
      break;
    case 'Google Calendar':
      symbol = <svg viewBox="0 0 40 40"><rect width="40" height="40" rx="4" fill="#4285f4"/><path fill="#fbbc04" d="M32 8h8v24h-8z"/><path fill="#34a853" d="M8 32h24v8H8z"/><path fill="white" d="M8 8h24v24H8zM40 32v8h-8z"/><path fill="#ea4335" d="M32 32h8l-8 8Z"/><text x="20" y="26" textAnchor="middle" fill="#2468dc" fontSize="17" fontWeight="600">31</text></svg>;
      break;
    default:
      return <Image className={styles.brand} src={`/assets/${app.toLowerCase()}.png`} width={150} height={52} alt={name} />;
  }
  return <span className={styles.symbol}><span aria-hidden="true">{symbol}</span>{name}</span>;
}

function Diagram() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={styles.diagram} role="img" aria-label="Zapier connects Gmail, Salesforce and Google Sheets with Slack, Google Calendar and SAP.">
      <svg className={styles.lines} viewBox="0 0 600 360" aria-hidden="true">
        {['M80 56H130Q160 56 160 86V148Q160 180 194 180H300','M80 180H300','M80 304H130Q160 304 160 274V212Q160 180 194 180H300'].map((d,i) =>
          <g key={d}>{[false,true].map(reverse => <g key={String(reverse)} transform={reverse ? 'translate(600 0) scale(-1 1)' : undefined}>
            <path d={d}/><path className={styles.pulse} d={d} style={{animationDelay: -i * 1.1 + 's', animationDirection: reverse ? 'reverse' : 'normal'}}/>
          </g>)}</g>)}
      </svg>
      {['Gmail','Slack','Salesforce','Google Calendar','Google Sheets','SAP'].map((app,i) =>
        <div className={styles.node} key={app} style={{left: i%2 ? '86.667%' : '13.333%', top: ['15.556%','50%','84.444%'][Math.floor(i/2)]}}>
          <Logo app={app} icon />
        </div>)}
      <div className={styles.zapier}>
        {!loaded && <span>zapier</span>}
        <Image alt="" width={190} height={60} unoptimized referrerPolicy="no-referrer"
          src="https://images.ctfassets.net/27w7hkots21d/4uzr8DBARNtnqgY1fAMrsI/b1c30673d991739d920e934fc5c6ff70/image.png"
          onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} style={{opacity: loaded ? 1 : 0}} />
      </div>
    </div>
  );
}

function useMotionControl() {
  const [paused,setPaused] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);
  return [paused, setPaused] as const;
}

export function AppShowcase({children}: {children: ReactNode}) {
  const [paused, setPaused] = useMotionControl();
  return (
    <div className={styles.showcase} data-paused={paused}>
      <section className={`wrap ${styles.hero}`}>
        <div>{children}</div>
        <Diagram />
      </section>
      <section className={`wrap ${styles.carousel}`} aria-label="Apps we connect">
        <div className={styles.viewport}>
          <div className={styles.track}>
            {[0,1].map(copy => <ul key={copy} aria-hidden={copy === 1}>
              {apps.map(app => <li key={app}><Logo app={app}/></li>)}
            </ul>)}
          </div>
        </div>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play app carousel' : 'Pause app carousel'}>
          {paused ? <Play/> : <Pause/>}
        </button>
      </section>
    </div>
  );
}
