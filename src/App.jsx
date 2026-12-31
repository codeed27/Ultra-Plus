import { useState } from "react";

import Home from "./pages/Home";
import Music from "./pages/Music";
import Characters from "./pages/Characters";
import Quiz from "./pages/Quiz";
import Origin from "./pages/Origin";
import QuoteVault from "./pages/QuoteVault";
import WhatIf from "./pages/WhatIf";
import MemoryLane from "./pages/MemoryLane";
import Ending from "./pages/Ending";

import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Navigate to a section on the Home page
  const goToSection = (id) => {
    if (currentPage !== "home") {
      setCurrentPage("home");

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 150);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  const goHome = () => {
    setCurrentPage("home");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="app-wrapper">

      {/* GLOBAL NAVIGATION */}

      <nav className="navbar">

        <div className="nav-logo" onClick={goHome}>
          HERO
          <span>ARCHIVE</span>
        </div>

        <div className="nav-links">

          <button
            className="nav-item"
            onClick={goHome}
          >
            <span className="nav-icon">⌂</span>
            HOME
          </button>

          <button
            className="nav-item"
            onClick={() => goToSection("characters")}
          >
            <span className="nav-icon">⚡</span>
            HERO ROSTER
          </button>

          <button
            className="nav-item"
            onClick={() => goToSection("quirks")}
          >
            <span className="nav-icon">✦</span>
            QUIRK LAB
          </button>

          <button
            className="nav-item music-nav-btn"
            onClick={() => setCurrentPage("music")}
          >
            <span className="nav-icon">♫</span>
            HERO SOUNDTRACK
          </button>

          <button
            className="nav-item archive-nav-btn"
            onClick={() => setCurrentPage("origin")}
          >
            <span className="nav-icon">▣</span>
            CLASSIFIED FILES
          </button>

        </div>

      </nav>


      {/* PAGE CONTENT */}

      <main className="app-content">

        {currentPage === "home" && (
          <Home
            onOpenMusic={() => setCurrentPage("music")}
            onOpenCharacters={() => setCurrentPage("characters")}
            onOpenQuiz={() => setCurrentPage("quiz")}
            onOpenOrigin={() => setCurrentPage("origin")}
            onOpenQuoteVault={() => setCurrentPage("quotes")}
            onOpenWhatIf={() => setCurrentPage("whatif")}
            onOpenMemoryLane={() => setCurrentPage("memory")}
            onOpenEnding={() => setCurrentPage("ending")}
          />
        )}

        {currentPage === "music" && (
          <Music onBack={goHome} />
        )}

        {currentPage === "characters" && (
          <Characters onBack={goHome} />
        )}

        {currentPage === "quiz" && (
          <Quiz onBack={goHome} />
        )}

        {currentPage === "origin" && (
          <Origin onBack={goHome} />
        )}

        {currentPage === "quotes" && (
          <QuoteVault onBack={goHome} />
        )}

        {currentPage === "whatif" && (
          <WhatIf onBack={goHome} />
        )}

        {currentPage === "memory" && (
          <MemoryLane onBack={goHome} />
        )}

        {currentPage === "ending" && (
          <Ending onBack={goHome} />
        )}

      </main>

    </div>
  );
}

export default App;