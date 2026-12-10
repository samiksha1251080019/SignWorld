import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import type { ReactNode } from 'react';

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [location] = useLocation();

  return (
    <div className="sw-app">
      <header className="sw-shell sw-topbar">
        <Link className="sw-brand" data-testid="link-home" href="/">
          <span className="sw-brand-mark" aria-hidden="true">
            <BookOpen size={21} strokeWidth={2.5} />
          </span>
          <span>
            <span className="sw-brand-name">SignBridge</span>
            <span className="sw-brand-sub">a little room to learn</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="sw-topbar-nav">
          <Link
            aria-current={location === '/learn' ? 'page' : undefined}
            className={`sw-nav-link ${location === '/learn' ? 'sw-nav-link-active' : ''}`}
            data-testid="link-learn-nav"
            href="/learn"
          >
            Learn A–Z <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
          <Link
            aria-current={location === '/practice' ? 'page' : undefined}
            className={`sw-nav-link ${location === '/practice' ? 'sw-nav-link-active' : ''}`}
            data-testid="link-practice-nav"
            href="/practice"
          >
            Trace Letters <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
          <Link
            aria-current={location === '/flashcards' ? 'page' : undefined}
            className={`sw-nav-link ${location === '/flashcards' ? 'sw-nav-link-active' : ''}`}
            data-testid="link-flashcards-nav"
            href="/flashcards"
          >
            Flashcards <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
