'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const slides = [
  {
    title: <>Leve o <strong>EMAI</strong> até você</>,
    label: 'Oficinas',
    href: '/oficinas',
    detailTitle: 'Oficinas de educação midiática',
    detail: 'Solicite uma oficina para sua instituição ou inscreva-se nas atividades com vagas abertas à comunidade.',
  },
  {
    title: <>Aprenda sobre como lidar com a <strong>internet</strong></>,
    label: 'Guia',
    href: '/guia',
    detailTitle: 'Guia de educação midiática',
    detail: 'Explore nove capítulos sobre checagem de informações, segurança online, inteligência artificial e cidadania digital.',
  },
  {
    title: <>Confira nossas postagens <strong>exclusivas</strong></>,
    label: 'Fórum',
    href: '/forum',
    detailTitle: 'Publicações da equipe EMAI',
    detail: 'Acompanhe notícias, registros das oficinas e materiais sobre educação midiática, reunidos em um só lugar.',
  },
];

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [linkFocused, setLinkFocused] = useState(false);
  const slide = slides[active];

  useEffect(() => {
    if (paused || linkFocused) return;

    const timer = window.setTimeout(() => {
      setActive((active + 1) % slides.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [active, paused, linkFocused]);

  return (
    <section className="home-hero container" aria-label="Destaques do EMAI">
      <button type="button" className="home-hero-arrow home-hero-arrow-prev" aria-label="Destaque anterior" onClick={() => setActive((active + slides.length - 1) % slides.length)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8" /></svg>
      </button>
      <div className="home-hero-content" id="hero-destaque" aria-live={paused || linkFocused ? 'polite' : 'off'}>
        <div className="home-hero-main">
          <h1>{slide.title}</h1>
          <Link href={slide.href} className="button primary" onFocus={() => setLinkFocused(true)} onBlur={() => setLinkFocused(false)}>
            {slide.label}
          </Link>
        </div>
        <div className="home-hero-detail">
          <h2>{slide.detailTitle}</h2>
          <p>{slide.detail}</p>
        </div>
      </div>
      <div className="home-hero-controls" role="group" aria-label="Selecionar destaque" onFocus={() => setLinkFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setLinkFocused(false); }}>
        <div className="home-hero-pagination">
          <button type="button" className="home-hero-playback" tabIndex={-1} aria-label={paused ? 'Retomar apresentação automática' : 'Pausar apresentação automática'} aria-controls="hero-destaque" onClick={() => setPaused(value => !value)}>
            {paused ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM15 5h3v14h-3z" /></svg>}
          </button>
          <div className="home-hero-dots">
          {slides.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-label={`Mostrar destaque de ${label}`}
              aria-controls="hero-destaque"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
          </div>
        </div>
      </div>
      <button type="button" className="home-hero-arrow home-hero-arrow-next" aria-label="Próximo destaque" onClick={() => setActive((active + 1) % slides.length)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
      </button>
    </section>
  );
}
