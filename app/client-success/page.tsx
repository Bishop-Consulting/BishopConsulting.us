import { stories } from './stories';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Client success | Bishop Consulting',
  description: 'See how Ryan and Sarah McKinney at Keller Williams Johnson City use property research and comparable sales to keep sellers informed.',
};

export default function Page() {
  return (
    <div className="wrap client-stories">
      <p className="crumb"><Link href="/">Home</Link><span>/</span>Client success</p>
      <h1>Client success</h1>
      {stories.map((story, index) => (
        <article id={story.id} key={story.id} className="client-story">
          <Image src={`/assets/${story.image}.webp`} alt={story.alt ?? ''} width={1200} height={800} priority={index === 0} />
          <div>
            <p className="story-context">{story.context}</p>
            <h2>{story.title}</h2>
            <p>{story.intro}</p>

            <ul className="client-projects">
              {story.projects.map(project => <li key={project}>{project}</li>)}
            </ul>

            <Link className="text-link" href={story.href}>{story.link} <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
