import "./Ending.css";

function Ending({ onBack }) {
  return (
    <div className="ending-page">

      <div className="ending-stars"></div>

      <button className="ending-back" onClick={onBack}>
        ← RETURN TO HERO ARCHIVE
      </button>

      <section className="ending-hero">

        <span className="ending-overline">
          THE FINAL CHAPTER
        </span>

        <h1>
          EVERY HERO HAS
          <br />
          <span>A STORY.</span>
        </h1>

        <p>
          Every story leaves a legacy.
          Every legacy inspires another beginning.
        </p>

        <div className="ending-divider">
          ✦ ━━━━━━━━━━━━━ ✦
        </div>

        <h2 className="ending-plus">
          PLUS ULTRA.
        </h2>

        <span className="ending-subtitle">
          GO BEYOND. NEVER STOP.
        </span>

      </section>

      <section className="ending-tribute">

        <span>A WORLD WORTH REMEMBERING</span>

        <h2>TO THE ONES WHO MADE THE STORY.</h2>

        <div className="ending-tribute-grid">

          <div>
            <span>01</span>
            <h3>THE HEROES</h3>
            <p>
              For those who stood between danger and the people
              they swore to protect.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>THE STUDENTS</h3>
            <p>
              For those who stumbled, learned, struggled and
              continued to grow.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>THE VILLAINS</h3>
            <p>
              For the stories that remind us that every person
              has a past worth understanding.
            </p>
          </div>

          <div>
            <span>04</span>
            <h3>THE LEGACY</h3>
            <p>
              For the dreams, sacrifices and memories that
              continue long after the battles end.
            </p>
          </div>

        </div>

      </section>

      <section className="ending-quote">

        <div className="ending-quote-mark">“</div>

        <h2>
          IT'S NOT ABOUT
          <br />
          HOW YOU START.
          <br />
          IT'S ABOUT
          <br />
          HOW YOU MOVE FORWARD.
        </h2>

        <span>THE SPIRIT OF PLUS ULTRA</span>

      </section>

      <section className="ending-message">

        <span>AND TO YOU, THE VISITOR...</span>

        <h2>
          YOUR STORY
          <br />
          ISN'T OVER.
        </h2>

        <p>
          Take the courage. Keep the memories.
          Find your own reason to move forward.
          And whatever happens...
        </p>

        <h3>GO BEYOND.</h3>

        <button onClick={onBack}>
          RE-ENTER THE HERO ARCHIVE ↗
        </button>

      </section>

      <footer className="ending-footer">

        <h2>HERO ARCHIVE</h2>

        <p>
          A tribute to dreams, determination and the spirit
          of becoming a hero.
        </p>

        <div>PLUS ULTRA • ALWAYS</div>

        <span>END OF ARCHIVE — BEGINNING OF YOUR STORY</span>

      </footer>

    </div>
  );
}

export default Ending;