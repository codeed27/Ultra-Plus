import { useState } from "react";
import characters from "../data/characters";
import "../Characters.css";

function Characters() {
  const [search, setSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase()) ||
    character.heroName.toLowerCase().includes(search.toLowerCase()) ||
    character.quirk.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="characters-page">

      <header className="characters-header">

        <p className="section-tag">U.A. HIGH SCHOOL DATABASE</p>

        <h1>
          CHARACTER <span>ARCHIVE</span>
        </h1>

        <p className="characters-description">
          Explore the heroes, students and personalities
          of the My Hero Academia universe.
        </p>

      </header>

      <div className="character-search">

        <input
          type="text"
          placeholder="Search characters, hero names or quirks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="character-count">
        <span>{filteredCharacters.length}</span> CHARACTERS FOUND
      </div>

      <div className="characters-grid">

        {filteredCharacters.map((character) => (

          <div
            className="character-card"
            key={character.id}
            onClick={() => setSelectedCharacter(character)}
          >

            <div className="character-number">
              NO. {String(character.id).padStart(3, "0")}
            </div>

            <div className="character-avatar">
              {character.name.charAt(0)}
            </div>

            <div className="character-info">

              <p className="character-category">
                {character.category}
              </p>

              <h2>{character.name}</h2>

              <p className="hero-name">
                {character.heroName}
              </p>

              <div className="character-quirk">
                <span>QUIRK</span>
                <p>{character.quirk}</p>
              </div>

              <div className="character-class">
                {character.class}
              </div>

              <button className="view-profile">
                VIEW PROFILE →
              </button>

            </div>

          </div>

        ))}

      </div>

      {filteredCharacters.length === 0 && (
        <div className="no-results">
          <h2>NO HERO FOUND</h2>
          <p>Try searching for another character.</p>
        </div>
      )}

      {selectedCharacter && (

        <div
          className="character-modal"
          onClick={() => setSelectedCharacter(null)}
        >

          <div
            className="character-modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-modal"
              onClick={() => setSelectedCharacter(null)}
            >
              ✕
            </button>

            <p className="section-tag">CHARACTER PROFILE</p>

            <h1>{selectedCharacter.name}</h1>

            <h3>{selectedCharacter.heroName}</h3>

            <div className="modal-detail">
              <span>QUIRK</span>
              <p>{selectedCharacter.quirk}</p>
            </div>

            <div className="modal-detail">
              <span>CLASS</span>
              <p>{selectedCharacter.class}</p>
            </div>

            <div className="modal-detail">
              <span>CATEGORY</span>
              <p>{selectedCharacter.category}</p>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Characters;