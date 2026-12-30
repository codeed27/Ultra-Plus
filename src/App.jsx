
import { useState } from "react";
import Home from "./pages/Home";
import Music from "./pages/Music";
import Characters from "./pages/Characters";
import "./App.css";


function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      {currentPage === "home" && (
        <Home
  onOpenMusic={() => setCurrentPage("music")}
  onOpenCharacters={() => setCurrentPage("characters")}
/>
      )}

      {currentPage === "music" && (
        <Music onBack={() => setCurrentPage("home")} />
      )}
      {currentPage === "characters" && (
  <Characters />
)}
    </>
  );
}

export default App;
