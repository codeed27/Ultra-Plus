import { useState } from "react";
import "./MemoryLane.css";

const memories = [
  {
    id: 1,
    category: "BEGINNINGS",
    title: "THE BOY WHO COULDN'T GIVE UP",
    character: "Izuku Midoriya",
    description:
      "A quirkless boy with an extraordinary dream. Despite being told that he could never become a hero, Izuku never stopped believing.",
    significance:
      "His determination catches the attention of All Might and changes the course of his life forever.",
    icon: "✦",
  },
  {
    id: 2,
    category: "FRIENDSHIP",
    title: "YOU CAN BECOME A HERO",
    character: "All Might & Deku",
    description:
      "The moment Izuku hears the words he has always wanted to hear from the person he admires most.",
    significance:
      "A new chapter begins as One For All is passed on to its next successor.",
    icon: "⚡",
  },
  {
    id: 3,
    category: "FRIENDSHIP",
    title: "THE CLASS THAT BECAME FAMILY",
    character: "Class 1-A",
    description:
      "From strangers to classmates, rivals to friends. Class 1-A gradually becomes a family that refuses to abandon one another.",
    significance:
      "Their bond becomes one of the greatest strengths of the next generation of heroes.",
    icon: "♡",
  },
  {
    id: 4,
    category: "BATTLES",
    title: "THE SYMBOL OF PEACE",
    character: "All Might",
    description:
      "The legendary hero stands against an overwhelming enemy, carrying the hopes of an entire society.",
    significance:
      "An era comes to an end, leaving the next generation with an enormous responsibility.",
    icon: "★",
  },
  {
    id: 5,
    category: "CHARACTER GROWTH",
    title: "IT'S YOUR POWER",
    character: "Shoto Todoroki",
    description:
      "Shoto begins to understand that his power belongs to him, not to the expectations placed upon him.",
    significance:
      "A defining moment in his journey towards accepting himself.",
    icon: "❄",
  },
  {
    id: 6,
    category: "FRIENDSHIP",
    title: "THE RIVALRY THAT NEVER ENDED",
    character: "Deku & Bakugo",
    description:
      "Two childhood acquaintances with completely different personalities, dreams and ways of approaching heroism.",
    significance:
      "Their complicated relationship gradually develops into mutual understanding and respect.",
    icon: "🔥",
  },
  {
    id: 7,
    category: "SACRIFICE",
    title: "THE WEIGHT OF A HERO",
    character: "Endeavor",
    description:
      "A hero must confront the consequences of his past while attempting to become someone his family can trust.",
    significance:
      "His journey explores responsibility, regret and the difficult process of change.",
    icon: "♨",
  },
  {
    id: 8,
    category: "BATTLES",
    title: "THE NEXT GENERATION RISES",
    character: "U.A. Students",
    description:
      "The students who once looked up to professional heroes begin taking responsibility for protecting others.",
    significance:
      "The future of hero society is no longer just an idea. It is something they must build themselves.",
    icon: "⚔",
  },
  {
    id: 9,
    category: "CHARACTER GROWTH",
    title: "BEYOND HERO AND VILLAIN",
    character: "Ochaco Uraraka",
    description:
      "Ochaco begins looking beyond the labels placed upon people and considers the feelings hidden behind their actions.",
    significance:
      "Her understanding of what it means to save someone grows beyond simply defeating an enemy.",
    icon: "♡",
  },
];

const categories = [
  "ALL",
  "BEGINNINGS",
  "FRIENDSHIP",
  "BATTLES",
  "SACRIFICE",
  "CHARACTER GROWTH",
];

function MemoryLane({ onBack }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedMemory, setSelectedMemory] = useState(null);

  const filteredMemories =
    activeCategory === "ALL"
      ? memories
      : memories.filter(
          (memory) => memory.category === activeCategory
        );

  return (
    <div className="memory-page">

      <button className="memory-back" onClick={onBack}>
        ← RETURN TO HERO ARCHIVE
      </button>

      <header className="memory-hero">
        <span>THE MEMORIES THAT MADE US</span>

        <h1>
          MHA <strong>MEMORY LANE</strong>
        </h1>

        <p>
          Every battle had a reason. Every friendship had a story.
          Every hero had a moment that changed everything.
        </p>

        <div className="memory-line">
          <span>BEGINNINGS</span>
          <span>→</span>
          <span>STRUGGLES</span>
          <span>→</span>
          <span>GROWTH</span>
          <span>→</span>
          <span>LEGACY</span>
        </div>
      </header>

      <section className="memory-intro">
        <div>
          <span>THE ARCHIVE OF MOMENTS</span>
          <h2>SOME MOMENTS NEVER FADE.</h2>
          <p>
            Revisit the defining moments of My Hero Academia.
            From the first dream of becoming a hero to the
            battles that tested everyone's determination.
          </p>
        </div>

        <div className="memory-heart">♡</div>
      </section>

      <section className="memory-collection">

        <div className="memory-heading">
          <span>OPEN THE PAGES OF HISTORY</span>
          <h2>THE MEMORY COLLECTION</h2>
        </div>

        <div className="memory-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="memory-timeline">

          {filteredMemories.map((memory, index) => (
            <article
              className="memory-card"
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
            >
              <div className="memory-card-number">
                MEMORY 0{memory.id}
              </div>

              <div className="memory-card-icon">
                {memory.icon}
              </div>

              <span>{memory.category}</span>

              <h3>{memory.title}</h3>

              <p className="memory-character">
                {memory.character}
              </p>

              <p className="memory-description">
                {memory.description}
              </p>

              <button>
                REVISIT THIS MOMENT ↗
              </button>
            </article>
          ))}

        </div>
      </section>

      {selectedMemory && (
        <div className="memory-overlay">
          <div className="memory-modal">

            <button
              className="memory-close"
              onClick={() => setSelectedMemory(null)}
            >
              ✕
            </button>

            <span>MEMORY 0{selectedMemory.id}</span>

            <div className="memory-modal-icon">
              {selectedMemory.icon}
            </div>

            <h2>{selectedMemory.title}</h2>

            <h3>{selectedMemory.character}</h3>

            <p>{selectedMemory.description}</p>

            <div className="memory-significance">
              <span>WHY THIS MOMENT MATTERS</span>
              <p>{selectedMemory.significance}</p>
            </div>

            <button
              className="memory-close-button"
              onClick={() => setSelectedMemory(null)}
            >
              BACK TO MEMORIES
            </button>

          </div>
        </div>
      )}

      <section className="memory-final">
        <span>A MESSAGE TO EVERY HERO</span>

        <h2>
          PLUS ULTRA.
        </h2>

        <p>
          No matter how difficult the journey becomes,
          keep moving forward.
        </p>

        <div>THE STORY CONTINUES...</div>
      </section>

      <footer className="memory-footer">
        HERO ARCHIVE • MEMORY LANE • MY HERO ACADEMIA
      </footer>

    </div>
  );
}

export default MemoryLane;