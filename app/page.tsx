import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>
      <main className="page-shell">
        <section className="hero-card">
          <p className="eyebrow">Next.js starter</p>
          <h1>Agentic Desktop</h1>
          <p className="description">
            This is a clean, minimal starting point for your new website built with Next.js.
          </p>
          <div className="actions">
            <Link href="/docs" className="primary-link">
              Read the docs
            </Link>
            <a href="https://github.com/AgenticDesktop" className="secondary-link">
              Visit GitHub
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
