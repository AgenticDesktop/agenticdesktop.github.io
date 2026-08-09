'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DocMeta } from '../../lib/docs';

interface DocsSidebarProps {
  docs: DocMeta[];
  groups: { section: string; items: DocMeta[] }[];
}

export default function DocsSidebar({ docs, groups }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="docs-sidebar">
      <nav className="docs-sidebar-nav">
        {groups.map((group) => (
          <div key={group.section} className="docs-sidebar-group">
            {group.section && (
              <p className="docs-sidebar-section-title">{group.section}</p>
            )}
            <ul className="docs-sidebar-links">
              {group.items.map((doc) => {
                const href = `/docs/${doc.slug}`;
                const isActive =
                  pathname === href ||
                  (href === '/docs/introduction' && pathname === '/docs');
                return (
                  <li key={doc.slug}>
                    <Link
                      href={href}
                      className={`docs-sidebar-link${isActive ? ' docs-sidebar-link--active' : ''}`}
                    >
                      {doc.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
