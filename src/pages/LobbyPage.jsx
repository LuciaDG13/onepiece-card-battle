<<<<<<< HEAD
import { useState } from "react";
import { useParty } from "../hooks/useParty";
import { useAuth } from "../hooks/useAuth.jsx";
import DeckBuilder from "./DeckBuilder.jsx";
import GamePage from "./GamePage.jsx";

import LobbyContainer from "../components/lobby/LobbyContainer.jsx";
import PartyCode from "../components/lobby/PartyCode.jsx";
import Waiting from "../components/lobby/Waiting.jsx";
import ListOpenParties from "../components/lobby/ListOpenParties.jsx";
import JoinByCode from "../components/lobby/JoinByCode.jsx";
import LobbyActions from "../components/lobby/LobbyActions.jsx";
import WaitingDeckOverlay from "../components/lobby/WaitingDeckOverlay.jsx";
import Background from "../components/background/Background.jsx";
import "../components/lobby/LobbyActions.css";

export default function LobbyPage() {
  const { user } = useAuth();
  const [inputId, setInputId] = useState("");
  const [selectedDeck, setSelectedDeck] = useState([]);
  const [deckValidated, setDeckValidated] = useState(false);

  const toggleCard = (card) => {
    if (selectedDeck.find((c) => c.id === card.id)) {
      setSelectedDeck(selectedDeck.filter((c) => c.id !== card.id));
    } else if (selectedDeck.length < 10) {
      setSelectedDeck([...selectedDeck, card]);
    }
  };

  const handleValidateDeck = () => {
    validateDeck(selectedDeck);
    setDeckValidated(true);
  };

  const {
    partyId,
    party,
    openParties,
    error,
    leaveParty,
    createParty,
    joinParty,
    validateDeck
  } = useParty(user);

  if (partyId) {
    if (party?.status === "in_game" || party?.status === "terminee") {
      return (
        <GamePage
          user={user}
          party={party}
          partyId={partyId}
          onBack={leaveParty}
        />
      );
    }

    return (
      <>
        <Background />
        <LobbyContainer wide={party?.status === "ready"}>
          <PartyCode partyId={partyId} />

          {party?.status === "waiting" && <Waiting />}

          {party?.status === "ready" && (
            <>
              {deckValidated && <WaitingDeckOverlay onLeave={leaveParty} />}
              <DeckBuilder selectedDeck={selectedDeck} onToggleCard={toggleCard} />
              <p className="deck-count">Mon Deck ({selectedDeck.length}/10)</p>
            </>
          )}

          <div className="lobby-row">
            {party?.status === "ready" && (
              <button
                className="lobby-button"
                disabled={selectedDeck.length !== 10}
                onClick={handleValidateDeck}
              >
                Valider mon Deck
              </button>
            )}
            <LobbyActions
              onCreateParty={createParty}
              onLeaveParty={leaveParty}
              inParty={true}
            />
          </div>
        </LobbyContainer>
      </>
    );
  }

  return (
    <>
      <Background />
      <LobbyContainer>
        <LobbyActions onCreateParty={createParty} inParty={false} />
 
        {openParties.length > 0 && (
          <ListOpenParties parties={openParties} onJoinParty={joinParty} />
        )}

        <JoinByCode
          inputId={inputId}
          setInputId={setInputId}
          onJoinParty={joinParty}
        />

        {error && <p>{error}</p>}
      </LobbyContainer>
    </>
  );
=======
import { useState } from "react";
import { useParty } from "../hooks/useParty";
import { useAuth } from "../hooks/useAuth.jsx";
import DeckBuilder from "./DeckBuilder.jsx";
import GamePage from "./GamePage.jsx";

import LobbyContainer from "../components/lobby/LobbyContainer.jsx";
import PartyCode from "../components/lobby/PartyCode.jsx";
import Waiting from "../components/lobby/Waiting.jsx";
import ListOpenParties from "../components/lobby/ListOpenParties.jsx";
import JoinByCode from "../components/lobby/JoinByCode.jsx";
import LobbyActions from "../components/lobby/LobbyActions.jsx";
import WaitingDeckOverlay from "../components/lobby/WaitingDeckOverlay.jsx";
import Background from "../components/background/Background.jsx";
import "../components/lobby/LobbyActions.css";

export default function LobbyPage() {
  const { user } = useAuth();
  const [inputId, setInputId] = useState("");
  const [selectedDeck, setSelectedDeck] = useState([]);
  const [deckValidated, setDeckValidated] = useState(false);

  const toggleCard = (card) => {
    if (selectedDeck.find((c) => c.id === card.id)) {
      setSelectedDeck(selectedDeck.filter((c) => c.id !== card.id));
    } else if (selectedDeck.length < 10) {
      setSelectedDeck([...selectedDeck, card]);
    }
  };

  const handleValidateDeck = () => {
    validateDeck(selectedDeck);
    setDeckValidated(true);
  };

  const {
    partyId,
    party,
    openParties,
    error,
    leaveParty,
    createParty,
    joinParty,
    validateDeck
  } = useParty(user);

  if (partyId) {
    if (party?.status === "in_game" || party?.status === "terminee") {
      return (
        <GamePage
          user={user}
          party={party}
          partyId={partyId}
          onBack={leaveParty}
        />
      );
    }

    return (
      <>
        <Background />
        <LobbyContainer>
          <PartyCode partyId={partyId} />

          {party?.status === "waiting" && <Waiting />}

          {party?.status === "ready" && (
            <>
              {deckValidated && <WaitingDeckOverlay onLeave={leaveParty} />}
              <DeckBuilder selectedDeck={selectedDeck} onToggleCard={toggleCard} />
              <p style={{ color: "white", margin: "8px 0" }}>
                Mon Deck ({selectedDeck.length}/10)
              </p>
              <button
                className="lobby-button"
                disabled={selectedDeck.length !== 10}
                onClick={handleValidateDeck}
                style={{ opacity: selectedDeck.length !== 10 ? 0.5 : 1, cursor: selectedDeck.length !== 10 ? "not-allowed" : "pointer" }}
              >
                Valider mon Deck
              </button>
            </>
          )}

          <LobbyActions
            onCreateParty={createParty}
            onLeaveParty={leaveParty}
            inParty={true}
          />
        </LobbyContainer>
      </>
    );
  }

  return (
    <>
      <Background />
      <LobbyContainer>
        <LobbyActions onCreateParty={createParty} inParty={false} />
 
        {openParties.length > 0 && (
          <ListOpenParties parties={openParties} onJoinParty={joinParty} />
        )}

        <JoinByCode
          inputId={inputId}
          setInputId={setInputId}
          onJoinParty={joinParty}
        />

        {error && <p>{error}</p>}
      </LobbyContainer>
    </>
  );
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}