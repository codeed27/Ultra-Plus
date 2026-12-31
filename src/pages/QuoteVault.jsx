import { useState } from "react";
import "./QuoteVault.css";

const quotes = [
  {
    character: "ALL MIGHT",
    role: "HERO",
    quote: "I AM HERE!",
    category: "Inspiration"
  },
  {
    character: "IZUKU MIDORIYA",
    role: "HERO",
    quote: "I have to save people. That's what heroes do.",
    category: "Determination"
  },
  {
    character: "KATSUKI BAKUGO",
    role: "HERO",
    quote: "I will win. That's what heroes do.",
    category: "Determination"
  },
  {
    character: "SHOTO TODOROKI",
    role: "HERO",
    quote: "It's your power, isn't it?",
    category: "Identity"
  },
  {
    character: "ALL MIGHT",
    role: "HERO",
    quote: "Go beyond! PLUS ULTRA!",
    category: "Inspiration"
  },
  {
    character: "MIRIO TOGATA",
    role: "HERO",
    quote: "A hero's job is to risk his life to turn his promises into reality!",
    category: "Courage"
  },
  {
    character: "SHOTA AIZAWA",
    role: "HERO",
    quote: "Sometimes I feel like giving up, but I just can't.",
    category: "Determination"
  },
  {
    character: "OCHACO URARAKA",
    role: "HERO",
    quote: "Who protects the heroes when they need protecting?",
    category: "Emotion"
  },
  {
    character: "TENYA IIDA",
    role: "HERO",
    quote: "I must become someone who can be relied upon!",
    category: "Determination"
  },
  {
    character: "ENDEAVOR",
    role: "HERO",
    quote: "Watch me.",
    category: "Determination"
  },
  {
    character: "TOMURA SHIGARAKI",
    role: "VILLAIN",
    quote: "I want to destroy everything.",
    category: "Darkness"
  },
  {
    character: "ALL FOR ONE",
    role: "VILLAIN",
    quote: "A symbol of peace? How ridiculous.",
    category: "Power"
  },
  {
    character: "DABI",
    role: "VILLAIN",
    quote: "The past never dies.",
    category: "Revenge"
  },
  {
    character: "HIMIKO TOGA",
    role: "VILLAIN",
    quote: "I just want to live the way I want.",
    category: "Identity"
  },
  {
    character: "TWICE",
    role: "VILLAIN",
    quote: "I'm just trying to live my life!",
    category: "Emotion"
  },
  {
    character: "STAIN",
    role: "VILLAIN",
    quote: "Only a true hero deserves to be called a hero.",
    category: "Ideology"
  },
  {
    character: "GENTLE CRIMINAL",
    role: "VILLAIN",
    quote: "I shall become a legend!",
    category: "Ambition"
  },
  {
    character: "IZUKU MIDORIYA",
    role: "HERO",
    quote: "I can't just stand by and watch someone suffer.",
    category: "Courage"
  }
];

function QuoteVault({ onBack }) {

  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [randomQuote, setRandomQuote] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const filteredQuotes = quotes.filter((item) => {

    const matchesFilter =
      filter === "ALL" || item.role === filter;

    const matchesSearch =
      item.character.toLowerCase().includes(search.toLowerCase()) ||
      item.quote.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  function generateRandomQuote() {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    setRandomQuote(quotes[randomIndex]);
  }

  function toggleFavorite(quote) {

    const exists = favorites.some(
      (item) =>
        item.character === quote.character &&
        item.quote === quote.quote
    );

    if (exists) {
      setFavorites(
        favorites.filter(
          (item) =>
            !(item.character === quote.character &&
              item.quote === quote.quote)
        )
      );
    } else {
      setFavorites([...favorites, quote]);
    }
  }

  function isFavorite(quote) {
    return favorites.some(
      (item) =>
        item.character === quote.character &&
        item.quote === quote.quote
    );
  }

  return (

    <div className="quote-vault">

      <button className="quote-back" onClick={onBack}>
        ← RETURN TO HERO ARCHIVE
      </button>

      <header className="quote-header">

        <span>U.A. HIGH SECURITY DATABASE</span>

        <h1>THE QUOTE VAULT</h1>

        <p>
          WORDS THAT CREATED LEGENDS.
          WORDS THAT CHANGED DESTINIES.
        </p>

        <div className="quote-header-line"></div>

      </header>


      {/* RANDOM QUOTE */}

      <section className="random-quote-section">

        <p className="quote-section-label">
          ✦ TRANSMISSION OF THE DAY
        </p>

        {randomQuote ? (

          <div className="random-quote-card">

            <h2>"{randomQuote.quote}"</h2>

            <span>— {randomQuote.character}</span>

            <p>{randomQuote.role}</p>

          </div>

        ) : (

          <div className="random-quote-card">

            <h2>
              Every great hero has words worth remembering.
            </h2>

            <span>YOUR NEXT INSPIRATION AWAITS.</span>

          </div>

        )}

        <button
          className="random-quote-btn"
          onClick={generateRandomQuote}
        >
          GENERATE RANDOM QUOTE ↻
        </button>

      </section>


      {/* SEARCH AND FILTER */}

      <section className="quote-library">

        <div className="quote-library-heading">

          <div>
            <span>ARCHIVED TRANSMISSIONS</span>
            <h2>THE COLLECTION</h2>
          </div>

          <p>{filteredQuotes.length} RECORDS FOUND</p>

        </div>

        <input
          className="quote-search"
          type="text"
          placeholder="Search character or dialogue..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <div className="quote-filters">

          <button
            className={filter === "ALL" ? "active" : ""}
            onClick={() => setFilter("ALL")}
          >
            ALL
          </button>

          <button
            className={filter === "HERO" ? "active" : ""}
            onClick={() => setFilter("HERO")}
          >
            HEROES
          </button>

          <button
            className={filter === "VILLAIN" ? "active" : ""}
            onClick={() => setFilter("VILLAIN")}
          >
            VILLAINS
          </button>

        </div>


        <div className="quote-grid">

          {filteredQuotes.map((item, index) => (

            <div
              className={`quote-card ${item.role.toLowerCase()}`}
              key={index}
            >

              <div className="quote-card-top">

                <span>{item.role} RECORD</span>

                <button
                  className={`favorite-btn ${
                    isFavorite(item) ? "saved" : ""
                  }`}
                  onClick={() => toggleFavorite(item)}
                >
                  {isFavorite(item) ? "♥" : "♡"}
                </button>

              </div>

              <div className="quote-mark">“</div>

              <h3>{item.quote}</h3>

              <div className="quote-card-bottom">

                <strong>{item.character}</strong>

                <span>{item.category}</span>

              </div>

            </div>

          ))}

        </div>

        {filteredQuotes.length === 0 && (

          <p className="no-quotes">
            NO RECORDS FOUND. TRY ANOTHER SEARCH.
          </p>

        )}

      </section>


      {/* FAVOURITES */}

      <section className="favorite-section">

        <span>PERSONAL COLLECTION</span>

        <h2>YOUR FAVOURITE WORDS ♥</h2>

        <p>
          {favorites.length} quotes saved in your personal archive.
        </p>

        {favorites.length === 0 ? (

          <p className="empty-favorites">
            Your collection is empty.
            Press the heart on any quote to save it here.
          </p>

        ) : (

          <div className="favorite-list">

            {favorites.map((item, index) => (

              <div className="favorite-item" key={index}>

                <p>"{item.quote}"</p>

                <strong>— {item.character}</strong>

                <button onClick={() => toggleFavorite(item)}>
                  REMOVE ×
                </button>

              </div>

            ))}

          </div>

        )}

      </section>


      <footer className="quote-footer">
        <p>HERO ARCHIVE • THE QUOTE VAULT</p>
        <span>END OF TRANSMISSION</span>
      </footer>

    </div>

  );
}

export default QuoteVault;