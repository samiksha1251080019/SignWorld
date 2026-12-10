import { ArrowRight, Pencil, Plus, Sparkles } from 'lucide-react';
import { Link } from 'wouter';

export default function Home() {
  return (
    <main>
      <section className="sw-shell sw-home-hero">
        <div className="sw-hero-copy sw-page-in">
          <div className="sw-eyebrow">Indian Sign Language alphabet</div>
          <h1 className="sw-hero-title">Big signs.<br /><em>Little</em> steps.</h1>
          <p className="sw-hero-description">
            A cheerful place for children and families to discover the A–Z of Indian Sign Language, one friendly letter at a time.
          </p>
          <div className="sw-hero-cta">
            <div className="sw-hero-buttons">
              <Link className="sw-button" data-testid="button-learn-az" href="/learn">
                Learn A–Z <ArrowRight size={19} strokeWidth={2.5} />
              </Link>
              <Link
                className="sw-button sw-button-secondary"
                data-testid="button-trace-letters"
                href="/practice"
              >
                <Pencil size={18} strokeWidth={2.4} /> Trace Letters
              </Link>
            </div>
            <span className="sw-hero-note">26 letters · interactive signs &amp; letter tracing</span>
          </div>
        </div>

        <div className="sw-book-art sw-page-in sw-delay-1" aria-label="A colorful picture-book illustration">
          <div className="sw-book-page">
            <span className="sw-sun" aria-hidden="true" />
            <Sparkles className="sw-doodle sw-doodle-one" aria-hidden="true" size={40} />
            <span className="sw-art-letter" aria-hidden="true">A</span>
            <span className="sw-art-caption">LET’S SIGN!</span>
            <Plus className="sw-doodle sw-doodle-two" aria-hidden="true" size={31} />
          </div>
        </div>
      </section>

      <section className="sw-home-strip">
        <div className="sw-shell sw-strip-inner">
          <div className="sw-page-in sw-delay-2">
            <p className="sw-eyebrow">Made for together-time</p>
            <h2 className="sw-strip-title">Look, copy, celebrate.</h2>
          </div>
          <p className="sw-strip-text sw-page-in sw-delay-3">
            Every letter is a tiny moment to notice. Take turns, try the shape, and let practice feel like play.
          </p>
        </div>
      </section>

      <section className="sw-home-modules sw-shell" aria-labelledby="home-modules-title">
        <div className="sw-home-module-copy">
          <p className="sw-eyebrow">Keep exploring</p>
          <h2 id="home-modules-title" className="sw-strip-title">Pick a way to learn</h2>
        </div>
        <article className="sw-home-module-card">
          <div className="sw-module-letter" aria-hidden="true">A<span>z</span></div>
          <div className="sw-module-details">
            <h3>Alphabet Flashcards</h3>
            <p>Learn letters and discover everyday objects with colourful interactive flashcards.</p>
            <Link className="sw-button sw-module-cta" data-testid="button-start-flashcards" href="/flashcards">
              Start Flashcards <ArrowRight size={19} strokeWidth={2.5} />
            </Link>
          </div>
        </article>
        <article className="sw-home-module-card">
          <div className="sw-module-letter" aria-hidden="true">Q<span>u</span></div>
          <div className="sw-module-details">
            <h3>Sign Quiz</h3>
            <p>Look at the sign and pick the matching letter. How many can you get right?</p>
            <Link className="sw-button sw-module-cta" data-testid="button-start-quiz" href="/quiz">
              Start Quiz <ArrowRight size={19} strokeWidth={2.5} />
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
