import "./JoinByCode.css";

export default function JoinByCode({ inputId, setInputId, onJoinParty }) {
  return (
    <div>
        <h2>Rejoindre avec un code</h2>
                
            <div className="join-row">
                <input
                    className="join-input"
                    placeholder="Entrer un code de partie"
                    value={inputId}
                    onChange={(e) => setInputId(e.target.value)}
                />
                <button className="join-button" onClick={() => onJoinParty(inputId)}>
                    Rejoindre
                </button>
            </div>
    </div>
  );
}