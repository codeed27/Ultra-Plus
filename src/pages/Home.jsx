import { useState } from "react";
import characters from "../data/characters";
import CharacterCard from "../components/CharacterCard";

function Home({ onOpenMusic, onOpenCharacters }) {

    const [quirkName, setQuirkName] = useState("");
const [quirkType, setQuirkType] = useState("Emitter");
const [ability, setAbility] = useState("");
const [strength, setStrength] = useState("");
const [weakness, setWeakness] = useState("");
const [combatRole, setCombatRole] = useState("Attack");
const [difficulty, setDifficulty] = useState("Medium");
const [activation, setActivation] = useState("Concentration");
const [createdQuirk, setCreatedQuirk] = useState(null);

    const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");

const filteredCharacters = characters.filter((character) => {
  const matchesSearch =
    character.name.toLowerCase().includes(search.toLowerCase()) ||
    character.heroName.toLowerCase().includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || character.category === filter;

  return matchesSearch && matchesFilter;
});
  return (
    <div className="home">

      <nav className="navbar">
        <h2>HERO ARCHIVE</h2>

        <div className="nav-links">
  <a href="#home">Home</a>
  <a href="#characters">Characters</a>
  <a href="#quirks">Quirk Lab</a>
  <a href="#quiz">Quiz</a>

  <button onClick={onOpenMusic} className="music-nav-btn">
    🎵 Music Universe
  </button>
  <button
  onClick={onOpenCharacters}
  className="music-nav-btn"
>
  ⚡ Full Character Archive
</button>
</div>
      </nav>

      <section className="hero-section" id="home">
        <p className="subtitle">
          WELCOME TO THE WORLD OF HEROES
        </p>

        <h1>
          MY HERO
          <span> ACADEMIA</span>
        </h1>

        <p className="description">
          Discover your favourite heroes, explore their quirks,
          and create your own hero identity.
        </p>

        <a className="explore-button" href="#characters">
          EXPLORE THE UNIVERSE →
        </a>
      </section>

      <section className="character-section" id="characters">

        <p>MEET YOUR FAVOURITE HEROES</p>

        <h2>THE HERO DATABASE</h2>

        <div className="character-controls">

  <input
    type="text"
    placeholder="Search your favourite hero..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
  >
    <option value="All">All Characters</option>
    <option value="Student">Students</option>
    <option value="Hero">Pro Heroes</option>
    <option value="Villain">Villains</option>
  </select>

</div>

<div className="character-grid">
  {filteredCharacters.map((character) => (
    <CharacterCard
      key={character.id}
      character={character}
    />
  ))}
</div>

{filteredCharacters.length === 0 && (
  <p className="no-results">No characters found!</p>
)}

      </section>
<section className="quirk-lab" id="quirks">

  <p className="subtitle">U.A. SPECIAL DEVELOPMENT DIVISION</p>

  <h2>QUIRK LAB</h2>

  <p className="quirk-description">
    New to the world of Quirks? Don't worry!
    Follow the steps and create your own superpower.
  </p>

  <form
    className="quirk-form"
    onSubmit={(e) => {
      e.preventDefault();

      setCreatedQuirk({
        name: quirkName,
        type: quirkType,
        ability,
        strength,
        weakness,
        combatRole,
        difficulty,
        activation
      });
    }}
  >

    <h3>01. NAME YOUR QUIRK</h3>

    <p>Give your superpower a unique identity.</p>

    <input
      type="text"
      placeholder="Example: Shadow Control"
      value={quirkName}
      onChange={(e) => setQuirkName(e.target.value)}
      required
    />


    <h3>02. SELECT YOUR QUIRK TYPE</h3>

    <p>Choose how your superpower works.</p>

    <select
      value={quirkType}
      onChange={(e) => setQuirkType(e.target.value)}
    >
      <option value="Emitter">Emitter - Produces or controls something</option>

      <option value="Transformation">Transformation - Changes your body</option>

      <option value="Mutant">Mutant - Permanent physical characteristics</option>
    </select>


    <h3>03. WHAT CAN YOUR QUIRK DO?</h3>

    <p>Choose an ability that describes your power.</p>

    <select
      value={ability}
      onChange={(e) => setAbility(e.target.value)}
      required
    >
      <option value="">Choose an ability</option>
      <option>Fire manipulation</option>
      <option>Ice manipulation</option>
      <option>Electricity control</option>
      <option>Shadow manipulation</option>
      <option>Teleportation</option>
      <option>Healing</option>
      <option>Super strength</option>
      <option>Super speed</option>
      <option>Gravity control</option>
      <option>Mind control</option>
      <option>Invisibility</option>
      <option>Sound manipulation</option>
      <option>Water manipulation</option>
      <option>Plant manipulation</option>
      <option>Energy absorption</option>
      <option>Time manipulation</option>
      <option>Custom ability</option>
    </select>


    <h3>04. CHOOSE YOUR STRENGTH</h3>

    <p>What makes your Quirk special?</p>

    <select
      value={strength}
      onChange={(e) => setStrength(e.target.value)}
      required
    >
      <option value="">Choose a strength</option>
      <option>Extremely powerful attacks</option>
      <option>Excellent defence</option>
      <option>High speed</option>
      <option>Long-range attacks</option>
      <option>Can fight multiple enemies</option>
      <option>Excellent healing ability</option>
      <option>Can protect teammates</option>
      <option>Excellent stealth</option>
      <option>Can control large areas</option>
      <option>Can adapt to different situations</option>
    </select>


    <h3>05. CHOOSE YOUR WEAKNESS</h3>

    <p>Every powerful Quirk needs a limitation.</p>

    <select
      value={weakness}
      onChange={(e) => setWeakness(e.target.value)}
      required
    >
      <option value="">Choose a weakness</option>
      <option>Uses too much stamina</option>
      <option>Requires physical contact</option>
      <option>Works only at close range</option>
      <option>Limited time duration</option>
      <option>Requires concentration</option>
      <option>Cannot work in extreme temperatures</option>
      <option>Causes physical pain</option>
      <option>Needs a specific environment</option>
      <option>Has a long recovery time</option>
      <option>Can accidentally affect teammates</option>
    </select>


    <h3>06. YOUR COMBAT ROLE</h3>

    <p>What would your role be in a hero team?</p>

    <select
      value={combatRole}
      onChange={(e) => setCombatRole(e.target.value)}
    >
      <option>Attack</option>
      <option>Defence</option>
      <option>Support</option>
      <option>Rescue</option>
      <option>Reconnaissance</option>
      <option>All-rounder</option>
    </select>


    <h3>07. QUIRK DIFFICULTY</h3>

    <p>How difficult is your Quirk to control?</p>

    <select
      value={difficulty}
      onChange={(e) => setDifficulty(e.target.value)}
    >
      <option>Easy</option>
      <option>Medium</option>
      <option>Hard</option>
      <option>Expert</option>
    </select>


    <h3>08. ACTIVATION METHOD</h3>

    <p>What does it take to activate your Quirk?</p>

    <select
      value={activation}
      onChange={(e) => setActivation(e.target.value)}
    >
      <option>Concentration</option>
      <option>Physical movement</option>
      <option>Physical contact</option>
      <option>Emotional response</option>
      <option>Voice command</option>
      <option>Natural activation</option>
    </select>


    <button type="submit">
      GENERATE MY QUIRK CARD →
    </button>

  </form>


  {createdQuirk && (

    <div className="created-quirk">

      <p>U.A. QUIRK REGISTRATION</p>

      <h3>{createdQuirk.name}</h3>

      <span>{createdQuirk.type} TYPE</span>

      <p><strong>ABILITY:</strong> {createdQuirk.ability}</p>

      <p><strong>STRENGTH:</strong> {createdQuirk.strength}</p>

      <p><strong>WEAKNESS:</strong> {createdQuirk.weakness}</p>

      <p><strong>COMBAT ROLE:</strong> {createdQuirk.combatRole}</p>

      <p><strong>DIFFICULTY:</strong> {createdQuirk.difficulty}</p>

      <p><strong>ACTIVATION:</strong> {createdQuirk.activation}</p>

      <h4>YOUR QUIRK HAS BEEN REGISTERED!</h4>

    </div>

  )}

</section>
    </div>
  );
}

export default Home;