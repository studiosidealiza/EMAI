import Shell from '@/components/Shell';
import HomeHero from '@/components/HomeHero';
import { projectObjective } from '@/lib/content';
import { pageData } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { content } = await pageData();

  return (
    <Shell content={content}>
      <HomeHero />
      <section className="home-about container" id="projeto" aria-labelledby="sobre-emai">
        <h2 id="sobre-emai">Sobre o EMAI</h2>
        <div className="home-about-content">
          <div>
            <h3>{content.heroTitle}</h3>
            <p>{content.heroDescription}</p>
          </div>
          <div>
            <p>{content.about}</p>
            <p>{content.mission}</p>
          </div>
        </div>
        <div className="home-about-objective">
          <h3>Objetivo do projeto</h3>
          {projectObjective.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    </Shell>
  );
}
