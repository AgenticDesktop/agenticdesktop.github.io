import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllSlugs, getDocBySlug } from '../../../lib/docs';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const entry = await getDocBySlug(params.slug);
  if (!entry) return { title: 'Not Found' };
  return {
    title: `${entry.meta.title} - Agentic Desktop Docs`,
    description: entry.meta.description,
  };
}

export default async function DocPage({ params }: { params: { slug: string } }) {
  const entry = await getDocBySlug(params.slug);
  if (!entry) notFound();

  return (
    <article className="doc-page">
      <header className="doc-header">
        <h1 className="doc-title">{entry.meta.title}</h1>
        {entry.meta.description && (
          <p className="doc-description">{entry.meta.description}</p>
        )}
      </header>

      {entry.headings.length > 0 && (
        <nav className="doc-toc" aria-label="Table of contents">
          <p className="doc-toc-title">On this page</p>
          <ul className="doc-toc-list">
            {entry.headings.map((h) => (
              <li key={h.id} className={`doc-toc-item doc-toc-item--h${h.level}`}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div
        className="doc-content"
        dangerouslySetInnerHTML={{ __html: entry.html }}
      />
    </article>
  );
}
