
import { useState } from "react";
import "../Music.css";
import { openingSongs } from "../data/songs";


function Music() {
  const [search, setSearch] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("All");

  const seasons = [
    "All",
    "Season 1",
    "Season 2",
    "Season 3",
    "Season 4",
    "Season 5",
    "Season 6",
    "Season 7",
    "Final Season",
  ];

  const filteredSongs = openingSongs.filter((song) => {
    const matchesSeason =
      selectedSeason === "All" || song.season === selectedSeason;

    const matchesSearch =
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase()) ||
      song.season.toLowerCase().includes(search.toLowerCase());

    return matchesSeason && matchesSearch;
  });

  return (
    <div className="music-page">
      <nav className="music-navbar">
        <a href="/" className="music-logo">HERO ARCHIVE</a>
        <a href="/" className="music-home-link">← Back to Home</a>
      </nav>

      <header className="music-hero">
        <div className="music-tag">♫ THE SOUNDTRACK COLLECTION</div>

        <h1>
          MUSIC <span>UNIVERSE</span>
        </h1>

        <p>
          Every journey has a soundtrack.
          Explore the opening themes of My Hero Academia.
        </p>

        <div className="music-total">
          <strong>{openingSongs.length}</strong>
          <span>OPENING SONGS</span>
        </div>
      </header>

      <main className="music-content">
        <div className="music-heading">
          <div>
            <span className="music-small-title">THE COLLECTION</span>
            <h2>Opening Collection</h2>
            <p>Find the music behind every hero's journey.</p>
          </div>
          <span className="music-note">♫</span>
        </div>

        <div className="music-controls">
          <input
            type="text"
            placeholder="Search songs, artists or seasons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
          >
            {seasons.map((season) => (
              <option key={season} value={season}>
                {season === "All" ? "All Seasons" : season}
              </option>
            ))}
          </select>
        </div>

        <div className="music-results">
          Showing {filteredSongs.length} of {openingSongs.length} songs
        </div>
<div className="youtube-playlist">
  <h2>🎵 Listen to the MHA Openings</h2>
  <p>Every opening theme in one place.</p>

  <iframe
    width="100%"
    height="380"
    src="https://www.youtube.com/embed/videoseries?list=PLwFnDkRFHYDKTMmNuq85UwRiO7NDkehsP"
    title="My Hero Academia Opening Songs Playlist"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  ></iframe>
</div>
        <div className="song-grid">
          {filteredSongs.map((song, index) => (
            <article className="song-card" key={song.title}>
              <div className="song-top">
                <span className="song-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="song-season">{song.season}</span>
              </div>

              <div className="song-art">
                <span>♫</span>
                <small>MY HERO ACADEMIA</small>
              </div>

              <div className="song-info">
                <span className="song-type">{song.number}</span>
                <h3>{song.title}</h3>
                <p>{song.japanese}</p>
                <p className="song-artist">{song.artist}</p>

                <div className="youtube-player">
  <iframe
  width="100%"
  height="250"
  src="https://www.youtube.com/embed/videoseries?list=PLwFnDkRFHYDKTMmNuq85UwRiO7NDkehsP"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
></iframe>
</div>
              </div>
            </article>
          ))}
        </div>

        {filteredSongs.length === 0 && (
          <div className="no-songs">
            <span>♫</span>
            <h3>No songs found</h3>
            <p>Try another song title, artist or season.</p>
          </div>
        )}
      </main>

      <footer className="music-footer">
        <h2>PLUS ULTRA!</h2>
        <p>Made for the love of My Hero Academia.</p>
        <a href="/">Return to Hero Archive ↑</a>
      </footer>
    </div>
  );
}

export default Music;
