import { useState } from "react";
import "./WhatIf.css";

const scenarios = [
  {
    id: 1,
    title: "WHAT IF... BAKUGO INHERITED ONE FOR ALL?",
    character: "Katsuki Bakugo",
    tag: "ALTERNATE SUCCESSOR",
    description:
      "Imagine Bakugo becoming the ninth successor of One For All. His explosive fighting style combined with the accumulated power of OFA would create an unstoppable force.",
    outcome:
      "A fiercely competitive successor who pushes the limits of One For All. But can someone driven by victory learn what it truly means to be a hero?",
    color: "orange",
  },
  {
    id: 2,
    title: "WHAT IF... SHIGARAKI BECAME A HERO?",
    character: "Tomura Shigaraki",
    tag: "ALTERNATE DESTINY",
    description:
      "What if Tenko Shimura had received the support and kindness he desperately needed as a child?",
    outcome:
      "Instead of destruction, his Decay could become a power used to protect others. A completely different future for the boy who once wanted to destroy everything.",
    color: "red",
  },
  {
    id: 3,
    title: "WHAT IF... ALL MIGHT NEVER MET DEKU?",
    character: "All Might & Deku",
    tag: "CHANGED HISTORY",
    description:
      "What if their paths had never crossed? Would Izuku still chase his dream of becoming a hero?",
    outcome:
      "Deku might have discovered another way to become a hero, while One For All could have found a different successor.",
    color: "blue",
  },
  {
    id: 4,
    title: "WHAT IF... TOGA JOINED THE HEROES?",
    character: "Himiko Toga",
    tag: "UNEXPECTED ALLIANCE",
    description:
      "What if someone had understood Toga instead of forcing her to hide who she was?",
    outcome:
      "With acceptance and guidance, her transformation ability could become an incredible tool for rescue and undercover missions.",
    color: "pink",
  },
  {
    id: 5,
    title: "WHAT IF... DABI NEVER LOST HIS WAY?",
    character: "Dabi / Toya Todoroki",
    tag: "FAMILY TIMELINE",
    description:
      "What if Toya had received the attention and emotional support he needed from his family?",
    outcome:
      "The Todoroki family could have had a very different future, without the hatred that eventually consumed Toya.",
    color: "purple",
  },
  {
    id: 6,
    title: "WHAT IF... EVERYONE SURVIVED THE WAR?",
    character: "Class 1-A",
    tag: "ALTERNATE FUTURE",
    description:
      "Imagine a world where the final conflict ended without devastating losses.",
    outcome:
      "Heroes and students would have the chance to rebuild society together and create a better future.",
    color: "green",
  },
];

function WhatIf({ onBack }) {
  const [selected, setSelected] = useState(null);
  const [choice, setChoice] = useState("");
  const [showResult, setShowResult] = useState(false);

  const paths = [
    {
      question: "A mysterious villain attacks U.A. What do you do?",
      options: [
        {
          label: "Protect the students first.",
          result:
            "You chose compassion. You put people's lives before victory. A true hero protects everyone.",
        },
        {
          label: "Fight the villain head-on.",
          result:
            "You chose courage. You face danger without hesitation. Sometimes the bravest move is standing your ground.",
        },
        {
          label: "Create a strategy with your team.",
          result:
            "You chose teamwork. A hero knows that even the strongest abilities become greater when combined.",
        },
      ],
    },
  ];

  return (
    <div className="whatif-page">

      <button className="whatif-back" onClick={onBack}>
        ← RETURN TO HERO ARCHIVE
      </button>

      <header className="whatif-header">
        <p className="whatif-label">BEYOND THE KNOWN TIMELINE</p>

        <h1>
          WHAT IF<span>...?</span>
        </h1>

        <h2>THE MULTIVERSE ARCHIVES</h2>

        <p>
          One decision can change everything. Explore the realities
          that could have existed in the world of My Hero Academia.
        </p>
      </header>

      <section className="whatif-intro">
        <div>
          <span>ARCHIVE 001</span>
          <h2>EVERY POSSIBILITY HAS A STORY.</h2>
          <p>
            Different choices. Different destinies. Different heroes.
            Step into alternate timelines and discover what might
            have happened.
          </p>
        </div>

        <div className="whatif-symbol">∞</div>
      </section>

      <section className="whatif-scenarios">
        <div className="whatif-section-heading">
          <span>EXPLORE ALTERNATE REALITIES</span>
          <h2>THE WHAT IF FILES</h2>
          <p>Select a timeline to uncover its story.</p>
        </div>

        <div className="whatif-grid">
          {scenarios.map((scenario) => (
            <article
              className={`whatif-card ${scenario.color}`}
              key={scenario.id}
              onClick={() => setSelected(scenario)}
            >
              <span className="whatif-number">
                REALITY 0{scenario.id}
              </span>

              <span className="whatif-tag">
                {scenario.tag}
              </span>

              <h3>{scenario.title}</h3>

              <p>{scenario.character}</p>

              <button
                onClick={() => setSelected(scenario)}
              >
                EXPLORE TIMELINE ↗
              </button>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="whatif-overlay">
          <div className="whatif-modal">

            <button
              className="whatif-close"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <span>ALTERNATE REALITY DISCOVERED</span>

            <h2>{selected.title}</h2>

            <p className="whatif-modal-description">
              {selected.description}
            </p>

            <div className="whatif-outcome">
              <h3>THE POSSIBLE OUTCOME</h3>
              <p>{selected.outcome}</p>
            </div>

            <button
              className="whatif-return"
              onClick={() => setSelected(null)}
            >
              RETURN TO ARCHIVES
            </button>

          </div>
        </div>
      )}

      <section className="whatif-choice-section">

        <span>YOUR DECISION MATTERS</span>

        <h2>CHOOSE YOUR PATH</h2>

        <p>
          You are a U.A. student. A dangerous situation has appeared.
          What will you do?
        </p>

        <div className="whatif-question">
          <h3>{paths[0].question}</h3>

          {paths[0].options.map((option, index) => (
            <button
              key={index}
              className={
                choice === option.label ? "chosen" : ""
              }
              onClick={() => {
                setChoice(option.label);
                setShowResult(false);
              }}
            >
              {option.label}
            </button>
          ))}

          {choice && (
            <button
              className="whatif-confirm"
              onClick={() => setShowResult(true)}
            >
              REVEAL MY OUTCOME
            </button>
          )}

          {showResult && (
            <div className="whatif-result">
              <h3>YOUR HERO PATH</h3>
              <p>
                {
                  paths[0].options.find(
                    (option) => option.label === choice
                  ).result
                }
              </p>
            </div>
          )}
        </div>

      </section>

      <footer className="whatif-footer">
        <h2>IN ANOTHER WORLD...</h2>
        <p>
          Perhaps the smallest decision creates the greatest change.
        </p>
        <span>HERO ARCHIVE • MULTIVERSE DIVISION</span>
      </footer>

    </div>
  );
}

export default WhatIf;