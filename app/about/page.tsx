import { pageMetadata } from '../seo';
import Link from 'next/link';
import styles from './about.module.css';

export const metadata = pageMetadata('/about/');

// Simplified state outlines. City markers use the same projection as the outlines.
function ServiceMap() {
  const pin = (longitude: number, latitude: number) => (
    <g transform={`translate(${20 + 23 * (107 + longitude)} ${90 + 27 * (36.5 - latitude)})`}>
      <circle r="16" fill="#1286df" opacity=".2" />
      <circle r="8" fill="#0065b5" stroke="white" strokeWidth="3" />
    </g>
  );
  return (
    <svg className={styles.map} viewBox="0 0 680 400" role="img" aria-label="Map highlighting Brownwood in central Texas and Johnson City in northeastern Tennessee">
      <g fill="#c9e5fa" stroke="#719fc5" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M31 212H112V90H181V129L187 133 194 132 201 139 211 140 217 144 222 141 231 146 237 143 247 150 254 144 260 146 266 142 279 142 285 146 295 144 302 148 310 148 311 188 316 197 318 207 325 217 324 227 328 236 324 249 325 257 318 258 312 263 302 266 300 259 295 265 299 270 284 281 270 287 267 284 263 290 254 293 249 302 243 302 246 310 237 317 233 316 237 324 234 338 237 351 243 367 242 378 230 375 223 376 211 370 203 368 196 359 188 357 186 345 179 337 175 324 167 317 160 303 152 296 145 284 135 277 130 267 121 263 110 263 102 272 99 281 87 276 72 264 69 250 58 239 49 234 41 221Z"/>
        <path d="M399 88L460 90 459 94 513 93 516 89 603 88 601 95 597 99 592 97 588 103 585 102 581 108 576 105 571 112 565 113 559 117 553 117 548 123 540 125 537 130 391 130 395 124 392 119 397 115 394 111 400 105 397 101 401 97Z"/>
      </g>
      <path d="M205 219 Q357 -69 587 95" fill="none" stroke="#4182b7" strokeWidth="2" strokeDasharray="5 7" />
      {pin(-98.9766,31.7124)}
      {pin(-82.3535,36.3134)}
      <g fontWeight="550" fontSize="21" fill="#102f4b">
        <text x="226" y="226">Brownwood</text>
        <text x="566" y="164" textAnchor="middle">Johnson City</text>
      </g>
      <g fontWeight="600" fontSize="13" letterSpacing="3" fill="#396588">
        <text x="167" y="253">TEXAS</text>
        <text x="421" y="116">TENNESSEE</text>
      </g>
    </svg>
  );
}

export default function Page() {
  return (
    <>
      <section className={styles.hero} id="approach">
        <div className={`wrap ${styles.intro}`}>
          <div>
            <p className="crumb"><Link href="/">Home</Link><span>/</span>About us</p>
            <h1>About us</h1>
            <p>Our team of four brings experience in software development, accounting, the skilled trades, financial planning and analysis (FP&amp;A), and sales.</p>
            <p>We’re especially interested in how artificial intelligence can help small businesses compete with larger companies. By automating repetitive tasks, we help small businesses increase output and improve the quality of their work.</p>
          </div>
          <ServiceMap />
        </div>
      </section>
      <section id="service-areas" className={`wrap ${styles.locations}`}>
        <div><h2>Where we work</h2><p>We also meet remotely.</p></div>
        <div><h3>Brownwood, Texas</h3><p>On-site visits within 100 miles, including Abilene and Bangs.</p></div>
        <div><h3>Johnson City, Tennessee</h3><p>On-site visits within 60 miles, including Kingsport, Bristol and Jonesborough. <Link href="/johnson-city-ai-consulting/">AI consulting in Johnson City</Link></p></div>
      </section>
    </>
  );
}
