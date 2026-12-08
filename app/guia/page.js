import Shell from '@/components/Shell';
import Icon from '@/components/Icon';
import { PageIntro } from '@/components/ui';
import { pageData } from '@/lib/data';
import { chapters } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Guia educativo' };

export default async function Guide() {
  const { content } = await pageData();

  return (
    <Shell content={content}>
      <PageIntro title="Guia de educação midiática">
        Combate à desinformação e cidadania digital, com exemplos e atividades para a sala de aula e o dia a dia. O guia também inclui glossário, referências, leituras complementares e um modelo de pacto de convivência digital para a turma.
      </PageIntro>
      <div className="container section guide-page-grid">
        <aside className="guide-aside">
          <img className="guide-cover" src="/guia-capa.jpg" alt="Capa do guia de educação midiática" />
          <div className="guide-info">
            <p>Kleber Lima · Fortaleza, 2026<br />EMAI · BFEAAC · UFC<br />PDF, 49 páginas</p>
            <div className="guide-actions">
              <a href="/guia-emai.pdf" target="_blank" rel="noreferrer" className="text-link">Abrir PDF</a>
              <a href="/guia-emai.pdf" download className="text-link">Baixar PDF</a>
            </div>
          </div>
        </aside>
        <section className="guide-chapters" aria-labelledby="guia-capitulos">
          <h2 id="guia-capitulos">Capítulos</h2>
          <div className="chapter-list">
            {chapters.map(([title, description, page]) => (
              <details key={title}>
                <summary>
                  <h3>{title}</h3>
                  <Icon name="plus" size={18} />
                </summary>
                <div className="chapter-body">
                  <p>{description}</p>
                  <a href={`/guia-emai.pdf#page=${page}`} target="_blank" rel="noreferrer" className="text-link">Ler este capítulo</a>
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}
