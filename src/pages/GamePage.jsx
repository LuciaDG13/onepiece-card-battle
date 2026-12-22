<<<<<<< HEAD
import { useGameState } from "../hooks/useGameState";

import Hand from "../components/hand/Hand";
import Player from "../components/player/Player";
import Field from "../components/game/Field";
import Oponent from "../components/oponent/Oponent";
import ButtonBack from "../components/buttons/Button-back";
import EndOverlay from "../components/game/EndOverlay";
import DefensePanel from "../components/game/DefensePanel";
import ResolutionBanner from "../components/game/ResolutionBanner";
import "../components/game/game.css";

export default function GamePage({ party, user, partyId, onBack }) {
  const {
    gameState,
    myKey,
    opponentKey,
    myState,
    opponentState,
    isMyTurn,
    isAttackPhase,
    isDefensePhase,
    isResolutionPhase,
    isDefending,
    monTerrain,
    terrainAdversaire,
    fieldAttack,
    fieldDefense,
    attackerAtk,
    resolutionData,
    compte,
    infoMessage,
    handleChooseCard,
    handleBlock,
    handleEncaisser,
  } = useGameState({ party, user, partyId });

  if (!gameState) {
    return <p style={{ textAlign: "center" }}>Initialisation de la partie...</p>;
  }

  const partieTerminee = party?.status === "terminee" && !isResolutionPhase;
  const gagnantFinal = gameState?.resultat?.gagnant;
  const raisonFin = gameState?.resultat?.raison ?? null;

  const tourAdversaire =
    !isResolutionPhase && !isDefending && !isMyTurn && isAttackPhase
      ? "Tour de " + (party[opponentKey]?.displayName ?? "l'adversaire") + "..."
      : null;

  const messageAAfficher = tourAdversaire ?? infoMessage;

  return (
    <div className="game">

      {partieTerminee && (
        <EndOverlay
          gagnantFinal={gagnantFinal}
          myKey={myKey}       
          raisonFin={raisonFin}   
          pvMoi={myState.pv}
          pvAdv={opponentState.pv}
          onBack={onBack}
        />
      )}

      <Hand
        cards={terrainAdversaire}
        selectedCard={null}
        setSelectedCard={() => {}}
      />

      <Oponent
        oponent={{
          name: party[opponentKey]?.displayName ?? "Adversaire",
          image: party[opponentKey]?.photoURL ?? "",
          pv: opponentState.pv,
          cards: opponentState.deck.length,
        }}
      />

      <Field
        oponentPlayedCard={fieldAttack}
        playerPlayedCard={fieldDefense}
      />

      {messageAAfficher && <div className="game-msg">{messageAAfficher}</div>}

      {isDefending && <DefensePanel onEncaisser={handleEncaisser} />}

      {isResolutionPhase && resolutionData && (
        <ResolutionBanner message={resolutionData.message} compte={compte} />
      )}

      <Hand
        cards={monTerrain}
        selectedCard={null}
        attackerAtk={attackerAtk}
        setSelectedCard={
          isMyTurn && isAttackPhase
            ? handleChooseCard
            : isDefending
            ? handleBlock
            : () => {}
        }
      />

      <Player
        player={{
          name: party[myKey]?.displayName ?? "Moi",
          image: user?.photoURL ?? "",
          pv: myState.pv,
          cards: myState.deck.length,
          deck: myState.deck,
        }}
      />

      <ButtonBack onBack={onBack} />
    </div>
  );
=======
import { useGameState } from "../hooks/useGameState";

import Hand from "../components/hand/Hand";
import Player from "../components/player/Player";
import Field from "../components/game/Field";
import Oponent from "../components/oponent/Oponent";
import ButtonBack from "../components/buttons/Button-back";
import EndOverlay from "../components/game/EndOverlay";
import DefensePanel from "../components/game/DefensePanel";
import ResolutionBanner from "../components/game/ResolutionBanner";

export default function GamePage({ party, user, partyId, onBack }) {
  const {
    gameState,
    myKey,
    opponentKey,
    myState,
    opponentState,
    isMyTurn,
    isAttackPhase,
    isDefensePhase,
    isResolutionPhase,
    isDefending,
    monTerrain,
    terrainAdversaire,
    fieldAttack,
    fieldDefense,
    attackerAtk,
    resolutionData,
    compte,
    infoMessage,
    handleChooseCard,
    handleBlock,
    handleEncaisser,
  } = useGameState({ party, user, partyId });

  if (!gameState) {
    return <p style={{ textAlign: "center" }}>Initialisation de la partie...</p>;
  }

  const partieTerminee = party?.status === "terminee" && !isResolutionPhase;
  const gagnantFinal = gameState?.resultat?.gagnant;
  const raisonFin = gameState?.resultat?.raison ?? null;

  const tourAdversaire =
    !isResolutionPhase && !isDefending && !isMyTurn && isAttackPhase
      ? "Tour de " + (party[opponentKey]?.displayName ?? "l'adversaire") + "..."
      : null;

  const messageAAfficher = tourAdversaire ?? infoMessage;

  return (
    <div style={{ position: "relative" }}>

      {partieTerminee && (
        <EndOverlay
          gagnantFinal={gagnantFinal}
          myKey={myKey}       
          raisonFin={raisonFin}   
          pvMoi={myState.pv}
          pvAdv={opponentState.pv}
          onBack={onBack}
        />
      )}

      <Hand
        cards={terrainAdversaire}
        selectedCard={null}
        setSelectedCard={() => {}}
      />

      <Oponent
        oponent={{
          name: party[opponentKey]?.displayName ?? "Adversaire",
          image: party[opponentKey]?.photoURL ?? "",
          pv: opponentState.pv,
          cards: opponentState.deck.length,
        }}
      />

      <Field
        oponentPlayedCard={fieldAttack}
        playerPlayedCard={fieldDefense}
      />

      {messageAAfficher && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 15,
            padding: "0.4rem 1rem",
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            borderRadius: "6px",
            fontSize: "0.75rem",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {messageAAfficher}
        </div>
      )}

      {isDefending && <DefensePanel onEncaisser={handleEncaisser} />}

      {isResolutionPhase && resolutionData && (
        <ResolutionBanner message={resolutionData.message} compte={compte} />
      )}

      <Hand
        cards={monTerrain}
        selectedCard={null}
        attackerAtk={attackerAtk}
        setSelectedCard={
          isMyTurn && isAttackPhase
            ? handleChooseCard
            : isDefending
            ? handleBlock
            : () => {}
        }
      />

      <Player
        player={{
          name: party[myKey]?.displayName ?? "Moi",
          image: user?.photoURL ?? "",
          pv: myState.pv,
          cards: myState.deck.length,
          deck: myState.deck,
        }}
      />

      <ButtonBack onBack={onBack} />
    </div>
  );
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}