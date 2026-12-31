import { useState } from "react";
import characters from "../data/characters";

const featuredCharacters = [
  {
    id: 1,
    name: "IZUKU MIDORIYA",
    alias: "DEKU",
    quirk: "One For All",
    category: "HERO",
    image: "/deku3.jpg",
    power: 95,
    speed: 85,
    technique: 92
  },
  {
    id: 2,
    name: "ALL MIGHT",
    alias: "Symbol of Peace",
    quirk: "One For All",
    category: "HERO",
    image: "/allmight.jpg",
    power: 100,
    speed: 95,
    technique: 90
  },
  {
    id: 3,
    name: "KATSUKI BAKUGO",
    alias: "Great Explosion Murder God Dynamight",
    quirk: "Explosion",
    category: "HERO",
    image: "/baku.jpg",
    power: 96,
    speed: 94,
    technique: 90
  },
  {
    id: 4,
    name: "SHOTO TODOROKI",
    alias: "Shoto",
    quirk: "Half-Cold Half-Hot",
    category: "HERO",
    image: "/shoto.jpg",
    power: 93,
    speed: 85,
    technique: 95
  },
  {
    id: 5,
    name: "OCHACO URARAKA",
    alias: "Uravity",
    quirk: "Zero Gravity",
    category: "HERO",
    image: "/ochacho.jpg",
    power: 80,
    speed: 85,
    technique: 88
  },
  {
    id: 6,
    name: "TOMURA SHIGARAKI",
    alias: "Shigaraki",
    quirk: "Decay",
    category: "VILLAIN",
    image: "/ts.png",
    power: 99,
    speed: 90,
    technique: 95
  }
];
function Home({
  onOpenMusic,
  onOpenCharacters,
  onOpenQuiz,
  onOpenOrigin,
  onOpenQuoteVault,
  onOpenWhatIf,
  onOpenMemoryLane,
  onOpenEnding
}) {
 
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
    (character.heroName || character.alias || "")
  .toLowerCase()
  .includes(search.toLowerCase());
  const matchesFilter =
    filter === "All" || character.category === filter;

  return matchesSearch && matchesFilter;
});
  return (
    <div className="home">

      

 <section className="hero-section" id="home">

  <div className="hero-content">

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

  </div>

  

</section>
{/* THE ORIGIN FILES SECTION */}

<section className="origin-preview">

  <div className="origin-preview-content">

    <span className="origin-label">
      CLASSIFIED INFORMATION • U.A. DATABASE
    </span>

    <h2>THE ORIGIN FILES</h2>

    <p>
      The legacy of One For All.
      The darkness of All For One.
      Discover the history behind the greatest
      power struggle in hero society.
    </p>

    <button
      className="origin-explore-btn"
      onClick={onOpenOrigin}
    >
      UNLOCK CLASSIFIED RECORDS →
    </button>

  </div>

  <div className="origin-preview-symbol">
    OFA <span>VS</span> AFO
  </div>



</section>
      <section className="character-section" id="characters">

  <p className="character-subtitle">
    CHOOSE YOUR SIDE
  </p>

  <h2>CHARACTER SELECT</h2>

  <p className="character-intro">
    SELECT YOUR FAVOURITE CHARACTER FROM THE WORLD OF HEROES.
  </p>

  <div className="featured-grid">

    {featuredCharacters.map((character, index) => (

      <div className="featured-card" key={character.id}>

        <div className="featured-number">
          PLAYER 0{index + 1}
        </div>

        <div className="featured-image">
  <img
    src={character.image}
    alt={character.name}
    key={character.image}
  />
</div>

        <div className="featured-details">

          <span className="featured-category">
            {character.category}
          </span>

          <h3>{character.name}</h3>

          <p className="featured-alias">
            {character.alias}
          </p>

          <p className="featured-quirk">
            QUIRK: {character.quirk}
          </p>

          <div className="character-stats">

            <div>
              <span>POWER</span>
              <div className="stat-track">
                <div style={{ width: `${character.power}%` }} />
              </div>
            </div>

            <div>
              <span>SPEED</span>
              <div className="stat-track">
                <div style={{ width: `${character.speed}%` }} />
              </div>
            </div>

            <div>
              <span>TECHNIQUE</span>
              <div className="stat-track">
                <div style={{ width: `${character.technique}%` }} />
              </div>
            </div>

          </div>

        </div>

      </div>

    ))}

  </div>

  <div className="explore-archive">

    <p>THERE IS MORE BEYOND THE MAIN SIX.</p>

    <h2>EXPLORE THE MHA UNIVERSE</h2>

    <p>
      Discover U.A. students, professional heroes,
      legendary villains, teachers and many more.
    </p>

    <button onClick={onOpenCharacters}>
      EXPLORE ALL CHARACTERS →
    </button>

  </div>

</section>

{/* SPECIAL ARCHIVE FEATURES */}

<section className="special-features">

  <p className="subtitle">EXPLORE BEYOND THE KNOWN UNIVERSE</p>

  <h2>THE ARCHIVE EXPERIENCE</h2>

  <p className="special-intro">
    Discover forgotten words, alternate realities
    and unforgettable moments from the world of heroes.
  </p>

  <div className="special-features-grid">

    <div className="special-feature-card quote-feature">
      <span className="feature-number">01 / CLASSIFIED</span>
      <div className="feature-icon">❝</div>
      <h3>THE QUOTE VAULT</h3>
      <p>
        Words that inspired heroes.
        Words that terrified villains.
        Explore unforgettable dialogues.
      </p>
      <button onClick={onOpenQuoteVault}>
        OPEN QUOTE VAULT →
      </button>
    </div>

    <div className="special-feature-card whatif-feature">
      <span className="feature-number">02 / ALTERNATE REALITY</span>
      <div className="feature-icon">∞</div>
      <h3>WHAT IF...?</h3>
      <p>
        What if the past had changed?
        Enter alternate realities where anything
        could have happened.
      </p>
      <button onClick={onOpenWhatIf}>
        EXPLORE ALTERNATE WORLDS →
      </button>
    </div>

    <div className="special-feature-card memory-feature">
      <span className="feature-number">03 / ARCHIVED MEMORIES</span>
      <div className="feature-icon">⏳</div>
      <h3>MEMORY LANE</h3>
      <p>
        Relive the battles, friendships,
        sacrifices and turning points
        that shaped the world of heroes.
      </p>
      <button onClick={onOpenMemoryLane}>
        REVISIT THE MEMORIES →
      </button>
    </div>

  </div>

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
  <div
  className="feature-card ending-feature"
  onClick={onOpenEnding}
>
  <img
    src="/deku7.jpg"
    alt="My Hero Academia"
    className="ending-background"
  />

  <div className="ending-overlay">

    <span>✦ THE FINAL CHAPTER</span>

    <h3>BEYOND PLUS ULTRA</h3>

    <p>
      Every hero has a story. Discover the final chapter
      of the Hero Archive.
    </p>

    <button>ENTER THE ENDING ↗</button>

  </div>
</div>
</section>
    </div>
  );
}

export default Home;
