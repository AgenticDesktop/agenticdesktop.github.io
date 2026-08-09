import Link from 'next/link';
import { getAllDocs, getGroupedDocs } from '../../lib/docs';
import DocsSidebar from './DocsSidebar';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const docs = getAllDocs();
  const groups = getGroupedDocs();

  return (
    <>
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      <header className="docs-topbar">
        <Link href="/docs" className="docs-topbar-brand">
          Agentic Desktop Docs
        </Link>
        <Link href="/" className="docs-topbar-back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3L5 8l5 5" />
          </svg>
          Back to Home
        </Link>
      </header>

      <div className="docs-layout">
        <DocsSidebar docs={docs} groups={groups} />
        <main className="docs-main">{children}</main>
      </div>
    </>
  );
}
