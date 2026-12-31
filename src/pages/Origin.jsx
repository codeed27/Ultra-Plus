import { useState } from "react";
import "./Origin.css";

function Origin({ onBack }) {
  const [activeTab, setActiveTab] = useState("ofa");
  const [activeUser, setActiveUser] = useState(null);

  const successors = [
    {
      number: "01",
      name: "Yoichi Shigaraki",
      title: "THE FIRST USER",
      quirk: "Transfer",
      description:
        "The younger brother of All For One. He possessed a seemingly weak transfer Quirk, which became the foundation of One For All."
    },
    {
      number: "02",
      name: "Kudo",
      title: "THE SECOND USER",
      quirk: "Gearshift",
      description:
        "A resistance fighter who opposed All For One and helped Yoichi escape his control."
    },
    {
      number: "03",
      name: "Bruce",
      title: "THE THIRD USER",
      quirk: "Fa Jin",
      description:
        "An ally of Kudo who became one of the earliest successors of One For All."
    },
    {
      number: "04",
      name: "Hikage Shinomori",
      title: "THE FOURTH USER",
      quirk: "Danger Sense",
      description:
        "He spent years developing One For All and studying its growing power."
    },
    {
      number: "05",
      name: "Daigoro Banjo",
      title: "THE FIFTH USER",
      quirk: "Blackwhip",
      description:
        "A powerful and energetic hero who passed One For All to the next generation."
    },
    {
      number: "06",
      name: "En",
      title: "THE SIXTH USER",
      quirk: "Smokescreen",
      description:
        "One of the successors who helped preserve the legacy of One For All."
    },
    {
      number: "07",
      name: "Nana Shimura",
      title: "THE SEVENTH USER",
      quirk: "Float",
      description:
        "A compassionate hero and mentor to All Might. She entrusted the future of One For All to him."
    },
    {
      number: "08",
      name: "Toshinori Yagi",
      title: "THE EIGHTH USER",
      quirk: "One For All",
      description:
        "Known as All Might, he became the Symbol of Peace and carried One For All for many years."
    },
    {
      number: "09",
      name: "Izuku Midoriya",
      title: "THE NINTH USER",
      quirk: "One For All",
      description:
        "A boy born without a Quirk who inherited One For All and discovered the abilities of its previous successors."
    }
  ];

  const timeline = [
    {
      year: "THE BEGINNING",
      title: "The Age of All For One",
      description:
        "In a world where Quirks were emerging, All For One gained the ability to take and distribute Quirks."
    },
    {
      year: "THE BROTHERS",
      title: "Yoichi and All For One",
      description:
        "Yoichi opposed his brother's actions and became a prisoner of his power."
    },
    {
      year: "THE FIRST SUCCESSION",
      title: "The Birth of One For All",
      description:
        "All For One gave Yoichi a stockpiling Quirk. Combined with Yoichi's transfer ability, the two Quirks created One For All."
    },
    {
      year: "THE LEGACY",
      title: "Passing Down the Power",
      description:
        "One For All was passed from one successor to another, growing stronger with each generation."
    },
    {
      year: "THE SYMBOL",
      title: "The Era of All Might",
      description:
        "Toshinori Yagi became the eighth user and rose to become the Symbol of Peace."
    },
    {
      year: "THE NINTH",
      title: "Izuku Midoriya",
      description:
        "All Might chose Izuku as his successor, beginning a new chapter in One For All's history."
    }
  ];

  return (
    <main className="origin-page">

      <button
        className="origin-back"
        onClick={onBack}
      >
        ← RETURN
      </button>

      {/* HERO INTRODUCTION */}

      <header className="origin-hero">

        <span className="origin-label">
          HERO ARCHIVE · CLASSIFIED HISTORICAL RECORD
        </span>

        <h1>
          THE ORIGIN
          <span> FILES.</span>
        </h1>

        <p>
          TWO BROTHERS. TWO QUIRKS. ONE LEGACY THAT CHANGED THE WORLD.
        </p>

        <div className="origin-warning">
          ⚠ FULL STORY ARCHIVE · MANGA SPOILERS AHEAD
        </div>

      </header>

      {/* TWO QUIRKS */}

      <section className="origin-quirks">

        <button
          className={`origin-quirk-card ofa-card ${
            activeTab === "ofa" ? "active" : ""
          }`}
          onClick={() => setActiveTab("ofa")}
        >

          <span className="quirk-index">01 / THE LEGACY</span>

          <h2>ONE FOR ALL</h2>

          <p>
            A power passed down through generations.
          </p>

          <span className="quirk-explore">
            EXPLORE ITS HISTORY →
          </span>

        </button>

        <button
          className={`origin-quirk-card afo-card ${
            activeTab === "afo" ? "active" : ""
          }`}
          onClick={() => setActiveTab("afo")}
        >

          <span className="quirk-index">02 / THE POWER</span>

          <h2>ALL FOR ONE</h2>

          <p>
            The power to take and distribute Quirks.
          </p>

          <span className="quirk-explore">
            EXPLORE ITS HISTORY →
          </span>

        </button>

      </section>

      {/* INFORMATION PANEL */}

      <section className="origin-information">

        {activeTab === "ofa" ? (

          <>
            <span className="origin-section-label">
              CLASSIFIED FILE 001
            </span>

            <h2>THE LEGACY OF ONE FOR ALL</h2>

            <p>
              One For All originated when Yoichi Shigaraki's
              Quirk to transfer itself combined with a stockpiling
              Quirk given to him by his brother, All For One.
            </p>

            <p>
              What began as an apparently insignificant ability
              eventually became a powerful legacy passed down
              through successive users.
            </p>

            <div className="origin-fact-grid">

              <div>
                <span>FIRST USER</span>
                <h3>Yoichi Shigaraki</h3>
              </div>

              <div>
                <span>NINTH USER</span>
                <h3>Izuku Midoriya</h3>
              </div>

              <div>
                <span>CORE ABILITY</span>
                <h3>Stockpiling & Transfer</h3>
              </div>

            </div>
          </>

        ) : (

          <>
            <span className="origin-section-label">
              CLASSIFIED FILE 002
            </span>

            <h2>THE POWER OF ALL FOR ONE</h2>

            <p>
              All For One is a Quirk that allows its user to
              steal Quirks from others and give Quirks to other people.
            </p>

            <p>
              Its original wielder used this ability to gather
              power, control others and build an enormous network
              of influence.
            </p>

            <div className="origin-fact-grid">

              <div>
                <span>ORIGINAL USER</span>
                <h3>All For One</h3>
              </div>

              <div>
                <span>BROTHER</span>
                <h3>Yoichi Shigaraki</h3>
              </div>

              <div>
                <span>CORE ABILITY</span>
                <h3>Steal & Give Quirks</h3>
              </div>

            </div>
          </>

        )}

      </section>

      {/* HISTORY TIMELINE */}

      <section className="origin-timeline">

        <div className="origin-heading">

          <span>THE EVENTS THAT CHANGED EVERYTHING</span>

          <h2>HISTORY TIMELINE</h2>

        </div>

        <div className="timeline-list">

          {timeline.map((event, index) => (

            <div className="timeline-item" key={index}>

              <div className="timeline-marker">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="timeline-content">

                <span>{event.year}</span>

                <h3>{event.title}</h3>

                <p>{event.description}</p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* SUCCESSORS */}

      <section className="successors-section">

        <div className="origin-heading">

          <span>NINE GENERATIONS · ONE INHERITED WILL</span>

          <h2>THE SUCCESSORS OF OFA</h2>

          <p>
            Discover the people who carried One For All before Izuku.
          </p>

        </div>

        <div className="successor-grid">

          {successors.map((user) => (

            <button
              className="successor-card"
              key={user.number}
              onClick={() => setActiveUser(user)}
            >

              <span className="successor-number">
                {user.number}
              </span>

              <div className="successor-symbol">
                {user.name.charAt(0)}
              </div>

              <span className="successor-title">
                {user.title}
              </span>

              <h3>{user.name}</h3>

              <p>QUIRK: {user.quirk}</p>

              <small>OPEN PERSONNEL FILE ↗</small>

            </button>

          ))}

        </div>

      </section>

      {/* SUCCESSOR PROFILE */}

      {activeUser && (

        <div
          className="origin-modal"
          onClick={() => setActiveUser(null)}
        >

          <div
            className="origin-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="origin-close"
              onClick={() => setActiveUser(null)}
            >
              ✕
            </button>

            <span>{activeUser.title}</span>

            <h2>{activeUser.name}</h2>

            <h3>QUIRK · {activeUser.quirk}</h3>

            <p>{activeUser.description}</p>

          </div>

        </div>

      )}

      <footer className="origin-footer">
        HERO ARCHIVE · THE ORIGIN FILES · END OF RECORD
      </footer>

    </main>
  );
}

export default Origin;