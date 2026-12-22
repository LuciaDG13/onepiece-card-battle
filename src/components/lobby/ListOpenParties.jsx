import "./ListOpenParties.css";

export default function OpenPartiesList({ parties, onJoinParty }) {
  return (
    <div>
      <h2 className="parties">Parties en cours</h2>

      {parties.map((party) => (
        <div className= "party-text" key={party.id}>
          <span>
            Partie de {party.joueur1.displayName}
          </span>
          <button className= "join-button" onClick={() => onJoinParty(party.id)}>
            Rejoindre
          </button>
        </div>
      ))}
    </div>
  );
}