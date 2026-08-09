import Link from 'next/link';
import { getGroupedDocs } from '../../lib/docs';

export default function DocsIndexPage() {
  const groups = getGroupedDocs();

  return (
    <div className="docs-index">
      <div className="docs-index-hero">
        <p className="eyebrow">Documentation</p>
        <h1 className="docs-index-title">Explore the docs</h1>
        <p className="docs-index-desc">
          Everything you need to build with Agentic Desktop — from first setup to advanced customization.
        </p>
      </div>

      <div className="docs-cards">
        {groups.map((group) => (
          <div key={group.section} className="docs-card-group">
            {group.section && (
              <h2 className="docs-card-section-title">{group.section}</h2>
            )}
            <div className="docs-card-grid">
              {group.items.map((doc) => (
                <Link key={doc.slug} href={`/docs/${doc.slug}`} className="docs-card">
                  <h3 className="docs-card-title">{doc.title}</h3>
                  {doc.description && (
                    <p className="docs-card-desc">{doc.description}</p>
                  )}
                  <span className="docs-card-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
