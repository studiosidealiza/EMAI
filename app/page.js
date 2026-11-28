import Logo from '@/components/Logo';
import Link from 'next/link';
import Shell from '@/components/Shell';
import Icon from '@/components/Icon';
import { DateLabel } from '@/components/ui';
import { pageData } from '@/lib/data';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const { content, posts, available } = await pageData();
  return <Shell content={content}>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><h1>{content.heroTitle}</h1><p>{content.heroDescription}</p><div className="hero-actions"><Link className="button primary" href="/oficinas">Participe de uma oficina <Icon name="arrow" size={17}/></Link><Link className="button primary" href="/guia">Explore o guia <Icon name="arrow" size={17}/></Link></div></div>
    <div className="hero-art" aria-label="Antes de compartilhar, questione. Uma ideia do EMAI."><div className="art-grid"/><div className="signal signal-one"/><div className="signal signal-two"/><div className="signal signal-three"/><span className="art-spark">✳</span><div className="art-message">Antes de<br/>compartilhar,<br/><em>questione.</em></div><div className="art-bottom"><Logo decorative /></div></div>
    </div></section>
    <section className="section container about-section" id="projeto"><div><h2>Sobre o EMAI</h2></div><div className="about-copy"><p>{content.about}</p><p>{content.mission}</p><a className="text-link" href="#caminhos">Conheça nossos caminhos <Icon name="arrow" size={18}/></a></div></section>
    <section className="container pathways" id="caminhos">{[
      ['book','Aprender para questionar','Ferramentas para avaliar informações, identificar fontes e reconhecer a desinformação.'],
      ['shield','Cuidar para navegar','Conhecimento para proteger seus dados e construir uma relação saudável com as telas.'],
      ['people','Conectar para transformar','A universidade e a comunidade aprendendo juntas, em oficinas e espaços de diálogo.']
    ].map(([icon,title,description])=><article key={title} className="pathway"><div className="pathway-top"><Icon name={icon} size={27}/></div><h3>{title}</h3><p>{description}</p></article>)}</section>
    <section className="section container"><div className="guide-feature"><div className="guide-cover-wrap"><img className="guide-cover" src="/guia-capa.jpg" alt="Capa do Guia de educação midiática: combate à desinformação e cidadania digital, de Kleber Lima"/></div><div className="guide-feature-copy"><h2>Guia de educação midiática</h2><p>Desinformação, segurança online, inteligência artificial e cidadania digital. Um material com linguagem acessível, exemplos e atividades para aprender e compartilhar.</p><div className="guide-tags"><span>9 capítulos</span><span>Atividades práticas</span><span>Acesso gratuito</span></div><div className="hero-actions"><Link href="/guia" className="button primary">Conheça o guia <Icon name="arrow" size={17}/></Link><a href="/guia-emai.pdf" download className="text-link"><Icon name="download" size={18}/> Baixar PDF</a></div></div></div></section>
    <section className="container forum-home section-bottom"><div className="section-heading"><div><h2>Fórum do EMAI</h2></div><Link className="text-link" href="/forum">Todas as publicações <Icon name="arrow" size={17}/></Link></div>
    {posts.length ? <div className="post-grid">{posts.slice(0,3).map(post=><Link href={`/forum#${post.id}`} className="post-card" key={post.id}><span className="badge">{post.category}</span><h3>{post.title}</h3><p>{post.body.slice(0,160)}{post.body.length>160?'…':''}</p><div className="post-meta"><DateLabel value={post.created_at}/><Icon name="diagonal"/></div></Link>)}</div> : <div className="home-empty"><div className="empty-icon"><Icon name="chat" size={24}/></div><div><h3>{available?'Nosso próximo encontro começa por aqui.':'Acompanhe as novidades do projeto.'}</h3><p>{available?'Em breve, a equipe compartilhará notícias, materiais e registros das oficinas.':'As publicações estarão disponíveis assim que o serviço estiver conectado.'}</p></div><Link href="/forum" aria-label="Acessar o fórum"><Icon name="arrow"/></Link></div>}
    </section>
    <section className="workshop-banner"><div className="container"><div><h2>Leve essa conversa<br/>para a sua instituição.</h2><p>Solicite uma oficina ou encontre uma vaga para participar.</p></div><Link href="/oficinas" className="button white">Conheça as oficinas <Icon name="diagonal" size={18}/></Link></div></section>
  </Shell>;
}
