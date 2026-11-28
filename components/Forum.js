'use client';

import { useState } from 'react';
import Icon from './Icon';
import { DateLabel, Empty, Notice } from './ui';

export default function Forum({ posts, available }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(null);
  const categories = [...new Set(posts.map(post => post.category))];
  const query = search.trim().toLocaleLowerCase('pt-BR');
  const visible = posts.filter(post =>
    (category === null || post.category === category) &&
    `${post.title} ${post.body}`.toLocaleLowerCase('pt-BR').includes(query)
  );

  return (
    <section className="container section forum-layout" aria-label="Publicações">
      <div className="forum-tools">
        <label className="search-input">
          <Icon name="search" />
          <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar publicações" aria-label="Buscar publicações" />
        </label>
        {categories.length > 0 && (
          <div className="category-list" role="group" aria-label="Filtrar por categoria">
            <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>Todas as categorias</button>
            {categories.map(item => (
              <button type="button" aria-pressed={category === item} key={item} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        )}
      </div>
      {!available && <Notice warning message="Não foi possível carregar as publicações. Tente novamente mais tarde." />}
      {available && (visible.length > 0 ? (
        <div className="forum-posts">
          {visible.map(post => (
            <article className="forum-post" key={post.id} id={post.id}>
              <div className="post-heading"><span className="badge">{post.category}</span><DateLabel value={post.created_at} /></div>
              <h2>{post.title}</h2>
              <p className="post-body">{post.body}</p>
            </article>
          ))}
        </div>
      ) : (
        <Empty icon="chat" title={posts.length ? 'Nenhuma publicação encontrada' : 'Ainda não há publicações'}>
          {posts.length ? 'Tente outra palavra ou categoria.' : 'As publicações da equipe EMAI aparecerão aqui.'}
        </Empty>
      ))}
    </section>
  );
}
