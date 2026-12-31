import { useState } from "react";

import {
  class1A,
  class1B,
  proHeroes,
  teachers,
  bigThree,
  otherHeroes,
  leagueVillains,
  liberationFront,
  shieHassaikai,
  independentVillains
} from "../data/characters";

import "./Characters.css";

function Characters({ onBack }) {

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  // CHARACTER CATEGORIES

  const categories = [
    {
      id: "students",
      title: "U.A. STUDENTS",
      subtitle: "THE NEXT GENERATION OF HEROES",
      description: "Discover the students training to become professional heroes.",
      count: class1A.length + class1B.length,
      groups: [
        { title: "CLASS 1-A", characters: class1A },
        { title: "CLASS 1-B", characters: class1B }
      ],
      symbol: "🎓",
      color: "blue"
    },

    {
      id: "heroes",
      title: "PRO HEROES",
      subtitle: "THE SYMBOLS OF JUSTICE",
      description: "Meet the professional heroes protecting society.",
      count: proHeroes.length,
      groups: [
        { title: "PRO HEROES", characters: proHeroes }
      ],
      symbol: "🦸",
      color: "cyan"
    },

    {
      id: "staff",
      title: "U.A. STAFF",
      subtitle: "THE MINDS BEHIND THE HEROES",
      description: "Meet the teachers and staff of U.A. High School.",
      count: teachers.length,
      groups: [
        { title: "U.A. TEACHERS", characters: teachers }
      ],
      symbol: "🏫",
      color: "purple"
    },

    {
      id: "bigthree",
      title: "THE BIG THREE",
      subtitle: "U.A.'S ELITE STUDENTS",
      description: "Discover the three most prominent students at U.A.",
      count: bigThree.length,
      groups: [
        { title: "THE BIG THREE", characters: bigThree }
      ],
      symbol: "👑",
      color: "gold"
    },

    {
      id: "otherheroes",
      title: "OTHER HEROES",
      subtitle: "BEYOND THE SPOTLIGHT",
      description: "Explore other heroes from the MHA universe.",
      count: otherHeroes.length,
      groups: [
        { title: "OTHER HEROES", characters: otherHeroes }
      ],
      symbol: "⚡",
      color: "cyan"
    },

    {
      id: "villains",
      title: "VILLAINS",
      subtitle: "THE FORCES OF CHAOS",
      description: "Explore the organisations that challenge hero society.",
      count:
        leagueVillains.length +
        liberationFront.length +
        shieHassaikai.length,
      groups: [
        { title: "LEAGUE OF VILLAINS", characters: leagueVillains },
        { title: "PARANORMAL LIBERATION FRONT", characters: liberationFront },
        { title: "SHIE HASSAIKAI", characters: shieHassaikai }
      ],
      symbol: "☠",
      color: "red"
    },

    {
      id: "independent",
      title: "INDEPENDENT VILLAINS",
      subtitle: "OUTSIDE THE ORGANISATIONS",
      description: "Meet villains operating independently.",
      count: independentVillains.length,
      groups: [
        { title: "INDEPENDENT VILLAINS", characters: independentVillains }
      ],
      symbol: "🩸",
      color: "red"
    }
  ];

  // SEARCH FILTER

  const filterCharacters = (list) => {

    return list.filter((character) => {

      const text =
        `${character.name || ""} ${character.alias || ""} ${character.quirk || ""}`
        .toLowerCase();

      return text.includes(search.toLowerCase());

    });

  };

  // CHARACTER CARD

 // CHARACTER CARD

function CharacterCard({ character }) {

  return (
    <button
      className="character-card"
      onClick={() => setSelectedCharacter(character)}
    >

      {character.image && (
        <div className="character-art">

          <img
            src={character.image}
            alt={character.name}
            onError={(e) => {
              e.currentTarget.parentElement.style.display = "none";
            }}
          />

          <span className="character-number">
            #{String(character.id).padStart(3, "0")}
          </span>

        </div>
      )}

      <div className="character-card-info">

        <h3>{character.name}</h3>

        <p>{character.alias || "Unknown Alias"}</p>

        <span>
          QUIRK · {character.quirk || "Unknown"}
        </span>

        <small>VIEW PROFILE ↗</small>

      </div>

    </button>
  );

}

     

  

  // CATEGORY LANDING PAGE

  if (!selectedCategory) {

    return (

      <main className="archive-page">

        <button className="archive-back" onClick={onBack}>
          ← BACK TO HOME
        </button>

        <header className="archive-heading">

          <span>MY HERO ACADEMIA · CLASSIFIED DATABASE</span>

          <h1>EXPLORE THE UNIVERSE<span>.</span></h1>

          <p>
            CHOOSE YOUR CATEGORY. DISCOVER THEIR STORIES.
          </p>

        </header>

        <div className="archive-intro">

          <h2>CHARACTER ARCHIVE</h2>

          <p>
            From aspiring heroes to the villains who challenge society,
            discover the people of My Hero Academia.
          </p>

        </div>

        <div className="archive-category-grid">

          {categories.map((category) => (

            <button
              key={category.id}
              className={`archive-category-card ${category.color}`}
              onClick={() => {
                setSelectedCategory(category);
                setSearch("");
              }}
            >

              <span className="category-symbol">
                {category.symbol}
              </span>

              <span className="category-count">
                {category.count} ENTRIES
              </span>

              <h3>{category.title}</h3>

              <p>{category.subtitle}</p>

              <span className="category-explore">
                EXPLORE CATEGORY →
              </span>

            </button>

          ))}

        </div>

        <footer className="archive-footer">
          HERO ARCHIVE · YOUR GUIDE TO THE MHA UNIVERSE
        </footer>

      </main>

    );

  }

  // INDIVIDUAL CATEGORY PAGE

  return (

    <main className="archive-page">

      <button
        className="archive-back"
        onClick={() => {
          setSelectedCategory(null);
          setSearch("");
        }}
      >
        ← ALL CATEGORIES
      </button>

      <header className="archive-heading">

        <span>HERO ARCHIVE · CHARACTER DATABASE</span>

        <h1>{selectedCategory.title}<span>.</span></h1>

        <p>{selectedCategory.subtitle}</p>

      </header>

      <div className="archive-intro">

        <h2>{selectedCategory.title} DATABASE</h2>

        <p>{selectedCategory.description}</p>

      </div>

      <div className="archive-search">

        <input
          type="text"
          placeholder="Search by character name, alias or quirk..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

      </div>

      {selectedCategory.groups.map((group) => {

        const results = filterCharacters(group.characters);

        if (results.length === 0) return null;

        return (

          <section className="archive-character-group" key={group.title}>

            <div className="archive-group-heading">

              <h2>{group.title}</h2>

              <span>{results.length} CHARACTERS</span>

            </div>

            <div className="archive-character-grid">

              {results.map((character) => (

                <CharacterCard
                  key={character.id}
                  character={character}
                />

              ))}

            </div>

          </section>

        );

      })}

      {selectedCategory.groups.every(
        (group) => filterCharacters(group.characters).length === 0
      ) && (

        <p className="archive-no-results">
          NO CHARACTERS FOUND.
        </p>

      )}

      {/* CHARACTER PROFILE */}

      {selectedCharacter && (

        <div
          className="profile-backdrop"
          onClick={() => setSelectedCharacter(null)}
        >

          <div
            className="profile-window"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="profile-close"
              onClick={() => setSelectedCharacter(null)}
            >
              ✕
            </button>

            <span className="profile-label">
              HERO ARCHIVE · PERSONNEL FILE
            </span>

            <div className="profile-avatar">
              {selectedCharacter.name.charAt(0)}
            </div>

            <h2>{selectedCharacter.name}</h2>

            <h3>{selectedCharacter.alias || "Unknown Alias"}</h3>

            <div className="profile-details">

              <p>
                <span>QUIRK</span>
                {selectedCharacter.quirk || "Unknown"}
              </p>

              <p>
                <span>IDENTIFICATION</span>
                #{String(selectedCharacter.id).padStart(3, "0")}
              </p>

            </div>

            {selectedCharacter.description && (

              <p className="profile-description">
                {selectedCharacter.description}
              </p>

            )}

          </div>

        </div>

      )}

    </main>

  );

}

export default Characters;