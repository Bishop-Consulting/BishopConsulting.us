import Image from 'next/image';
import Link from 'next/link';

import styles from './media.module.css';

export const metadata = {
  title: 'Local Media Servers | Bishop Consulting',
  description: 'Husky is our in-house media server for schools and businesses. Explore local playback, library access, our integration manual and ongoing maintenance.',
};

export default function Page() {
  return (
    <>
      <section className={`page-intro with-photo ${styles.hero}`}>
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>Local Media Servers</p>
          <h1>Local Media Servers</h1>
          <p>Husky gives your school or business a private video library on your own server. Stream over your local network and choose who can watch. We built Husky from a fork of Jellyfin&rsquo;s open-source software.</p>
          <a className="text-link" href="#benefits">Explore library examples <svg aria-hidden="true"><use href="#arrow"/></svg></a>
        </div>
        <Image src="/assets/husky.webp" alt="Bishop Consulting Husky V1.3" width={2048} height={1152} priority />
      </section>

      <section className={`wrap ${styles.section}`} id="benefits">
        <h2>What goes in your library?</h2>
        <div className={styles.examples}>
          <article>
            <Image src="/assets/media-workstation.webp" alt="Video production workstation with dual monitors" width={1945} height={2048} />
            <h3>For businesses</h3>
            <p>Keep training videos and equipment demos in one place. Employees can stream without downloading files, and you can limit access by department.</p>
          </article>
          <article>
            <Image src="/assets/science-hill.webp" alt="Media server setup at Science Hill High School" width={1536} height={2048} />
            <h3>For schools</h3>
            <p>Teachers can find lessons and films by subject or search past games and performances. Schools can limit access to staff materials.</p>
          </article>
        </div>
      </section>

      <section className={styles.band} id="classroom">
        <div className={`wrap ${styles.section}`}>
          <h2>Husky in the classroom</h2>
          <div className={styles.classroom}>
            <div>
              <h3>Sign in with a school account</h3>
              <p>Teachers can use their existing school credentials through LDAP or a compatible single sign-on portal.</p>
              <p>Each teacher chooses which assigned libraries appear on their dashboard.</p>
              <Image className={styles.logo} src="/assets/ldap.svg" alt="LDAP.com — Lightweight Directory Access Protocol" width={1024} height={341} />
            </div>
            <div>
              <h3>Classroom film access</h3>
              <p>With a license that covers local storage and classroom streaming, schools can keep films available to authorized teachers even when streaming services remove them from their catalogs.</p>
              <h3>Playlists and playback</h3>
              <p>Teachers can save favorites, create lesson playlists and skip to a specific scene. Compatible files play directly on classroom computers without conversion.</p>
            </div>
          </div>
          <Link className="text-link" href="/client-success/#science-hill">See the Science Hill High School project <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.split} ${styles.support}`} id="manual">
        <Image src="/assets/husky-client-manual.webp" alt="Bishop Consulting Jellyfin client manual cover" width={739} height={1051} />
        <div>
          <h2>Client manual and support</h2>
          <p>Each installation includes a custom manual that explains how to add media, manage access and troubleshoot playback.</p>
          <h3>Ongoing maintenance</h3>
          <p>Maintenance plans cover software updates, access changes and help with startup or playback issues.</p>
          <a className="text-link" href="mailto:service@bishopconsulting.us?subject=Husky%20maintenance">Ask about maintenance plans <svg aria-hidden="true"><use href="#arrow"/></svg></a>
        </div>
      </section>
    </>
  );
}
