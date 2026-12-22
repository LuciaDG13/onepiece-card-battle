import "./LobbyActions.css";
import { useAuth } from "../../hooks/useAuth";

export default function LobbyActions({ onCreateParty, onLeaveParty, inParty }) {
  const { handleSignOut } = useAuth();
  return (
    <div>
    
        <button className="deconnexion-boutton" onClick={handleSignOut}>
          Deconnexion
        </button>

        {!inParty && (
          <>
            <h2> Créer une partie </h2>
            <button className="lobby-button" onClick={onCreateParty}>
              Créer une partie
            </button>
          </>
        )}

        {inParty && (
          <button className="lobby-button lobby-button-leave" onClick={onLeaveParty}>
            Quitter la partie
          </button>
        )}
        
    </div>
  );
}