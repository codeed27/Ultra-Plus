function CharacterCard({ character }) {
  return (
    <div className="character-card">
      <span className="character-number">
        NO. {String(character.id).padStart(2, "0")}
      </span>

      <h3>{character.name}</h3>

      <p className="hero-name">{character.heroName}</p>

      <div className="character-info">
        <p><strong>QUIRK:</strong> {character.quirk}</p>
        <p><strong>CLASS:</strong> {character.class}</p>
      </div>
<div className="character-image">
  <img
    src={character.image}
    alt={character.name}
    onError={(e) => {
      e.currentTarget.parentElement.style.display = "none";
    }}
  />
</div>
      <span className="character-tag">
        {character.category}
      </span>
    </div>
  );
}

export default CharacterCard;