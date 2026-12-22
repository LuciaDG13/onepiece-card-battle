<<<<<<< HEAD
import { useEffect, useState, useRef } from "react";
import { doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";

function piocherCartes(deck, count) {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  return {
    piochees: shuffled.slice(0, count),
    reste: shuffled.slice(count),
  };
}

export function normaliserCarte(card) {
  if (!card) return null;
  return {
    ...card,
    attack: card.attack ?? card.atk,
    defense: card.defense ?? card.def,
  };
}

export function useGameState({ party, user, partyId }) {
  const [gameState, setGameState] = useState(null);
  const [selectedPlayerCard, setSelectedCard] = useState(null);
  const [compte, setCompte] = useState(6);
  const resolveTimer = useRef(null);

  const isJoueur1 = party?.joueur1?.uid === user?.uid;
  const myKey = isJoueur1 ? "joueur1" : "joueur2";
  const opponentKey = isJoueur1 ? "joueur2" : "joueur1";

  useEffect(() => {
    if (!party || !partyId || party.gameState) return;

    const joueurActif = Math.random() < 0.5 ? "joueur1" : "joueur2";
    const { piochees: terrain1, reste: deck1 } = piocherCartes(party.joueur1.deck, 3);
    const { piochees: terrain2, reste: deck2 } = piocherCartes(party.joueur2.deck, 3);

    updateDoc(doc(db, "parties", partyId), {
      gameState: {
        joueurActif,
        phase: "attaque",
        carteAttaquante: null,
        resolution: null,
        joueur1: { pv: 5, terrain: terrain1, deck: deck1 },
        joueur2: { pv: 5, terrain: terrain2, deck: deck2 },
      },
    });
  }, [party, partyId]);

  useEffect(() => {
    if (!partyId) return;
    const unsub = onSnapshot(doc(db, "parties", partyId), (snap) => {
      if (snap.exists()) setGameState(snap.data().gameState ?? null);
    });
    return unsub;
  }, [partyId]);

  useEffect(() => {
    if (!gameState) return;

    if (gameState.phase === "resolution") {
      setCompte(6);
      if (resolveTimer.current) clearInterval(resolveTimer.current);

      resolveTimer.current = setInterval(() => {
        setCompte((c) => {
          if (c <= 1) {
            clearInterval(resolveTimer.current);
            resolveTimer.current = null;
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } else {
      if (resolveTimer.current) {
        clearInterval(resolveTimer.current);
        resolveTimer.current = null;
      }
      setCompte(6);
    }

    return () => {
      if (resolveTimer.current) {
        clearInterval(resolveTimer.current);
        resolveTimer.current = null;
      }
    };
  }, [gameState?.phase]);

  useEffect(() => {
    if (compte !== 0 || !gameState || gameState.phase !== "resolution") return;
    if (gameState.resolution?.resolvedBy === myKey) {
      updateDoc(doc(db, "parties", partyId), {
        "gameState.phase": "attaque",
        "gameState.resolution": null,
        "gameState.carteAttaquante": null,
      });
    }
  }, [compte]);

  function handleChooseCard(card) {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isAttackPhase = gameState?.phase === "attaque";
    if (!isMyTurn || !isAttackPhase) return;

    setSelectedCard(card);
    updateDoc(doc(db, "parties", partyId), {
      "gameState.carteAttaquante": card,
      "gameState.phase": "defense",
    });
  }

  function handleBlock(card) {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isDefensePhase = gameState?.phase === "defense";
    if (isMyTurn || !isDefensePhase) return;
    resoudreAttaque(card);
  }

  function handleEncaisser() {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isDefensePhase = gameState?.phase === "defense";
    if (isMyTurn || !isDefensePhase) return;
    resoudreAttaque(null);
  }

  async function resoudreAttaque(carteDefenseure) {
    const myState = gameState[myKey];
    const opponentState = gameState[opponentKey];
    const attaquante = normaliserCarte(gameState.carteAttaquante);
    const defCard = carteDefenseure ? normaliserCarte(carteDefenseure) : null;

    let terrainMoi = [...myState.terrain];
    let terrainAdv = [...opponentState.terrain];
    let pvMoi = myState.pv;
    let pvAdv = opponentState.pv;
    let deckMoi = [...myState.deck];
    let deckAdv = [...opponentState.deck];

    let messageResolution = "";

    if (defCard) {
      terrainMoi = terrainMoi.filter((c) => c.id !== defCard.id);
      terrainAdv = terrainAdv.filter((c) => c.id !== attaquante.id);

      if (attaquante.attack > defCard.defense) {
        pvMoi -= 1;
        messageResolution = `${attaquante.name} bat ${defCard.name} : -1 PV`;
      } else {
        messageResolution = `${defCard.name} résiste à ${attaquante.name}. Aucun PV perdu.`;
      }
    } else {
      pvMoi -= 1;
      messageResolution = `Attaque directe de ${attaquante.name} — -1 PV`;
    }

    while (terrainMoi.length < 3 && deckMoi.length > 0) {
      const idx = Math.floor(Math.random() * deckMoi.length);
      terrainMoi.push(deckMoi[idx]);
      deckMoi.splice(idx, 1);
    }
    while (terrainAdv.length < 3 && deckAdv.length > 0) {
      const idx = Math.floor(Math.random() * deckAdv.length);
      terrainAdv.push(deckAdv[idx]);
      deckAdv.splice(idx, 1);
    }
    const plusDeCartesMoi = terrainMoi.length === 0 && deckMoi.length === 0;
    const plusDeCartesAdv = terrainAdv.length === 0 && deckAdv.length === 0;

    let status = "in_game";
    let resultat = null;

    if (pvMoi <= 0 && pvAdv <= 0) {
      status = "terminee";
      resultat = { gagnant: "nul", raison: "double_ko" };
    } else if (pvMoi <= 0) {
      status = "terminee";
      resultat = { gagnant: opponentKey, raison: "pv" };
    } else if (pvAdv <= 0) {
      status = "terminee";
      resultat = { gagnant: myKey, raison: "pv" };
    } else if (plusDeCartesMoi && plusDeCartesAdv) {
      status = "terminee";
      resultat = { gagnant: "nul", raison: "plus_de_cartes" };
    } else if (plusDeCartesAdv) {
      status = "terminee";
      resultat = { gagnant: myKey, raison: "plus_de_cartes" };
    } else if (plusDeCartesMoi) {
      status = "terminee";
      resultat = { gagnant: opponentKey, raison: "plus_de_cartes" };
    }

    const prochainJoueur = gameState.joueurActif === "joueur1" ? "joueur2" : "joueur1";

    setSelectedCard(null);

    await updateDoc(doc(db, "parties", partyId), {
      status,
      resultat: resultat ?? null,
      "gameState.status": status,
      "gameState.resultat": resultat ?? null,
      "gameState.phase": "resolution",
      "gameState.joueurActif": prochainJoueur,
      "gameState.resolution": {
        carteAttaquante: attaquante,
        carteDefenseure: defCard,
        message: messageResolution,
        resolvedBy: myKey,
      },
      [`gameState.${myKey}.pv`]: pvMoi,
      [`gameState.${myKey}.terrain`]: terrainMoi,
      [`gameState.${myKey}.deck`]: deckMoi,
      [`gameState.${opponentKey}.pv`]: pvAdv,
      [`gameState.${opponentKey}.terrain`]: terrainAdv,
      [`gameState.${opponentKey}.deck`]: deckAdv,
    });
  }

  const isMyTurn = gameState?.joueurActif === myKey;
  const phase = gameState?.phase;
  const isAttackPhase = phase === "attaque";
  const isDefensePhase = phase === "defense";
  const isResolutionPhase = phase === "resolution";
  const isDefending = !isMyTurn && isDefensePhase;

  const myState = gameState?.[myKey];
  const opponentState = gameState?.[opponentKey];

  const monTerrain = myState?.terrain?.map(normaliserCarte) ?? [];
  const terrainAdversaire = opponentState?.terrain?.map(normaliserCarte) ?? [];

  const resolutionData = gameState?.resolution ?? null;

  const fieldAttack =
    isResolutionPhase && resolutionData
      ? normaliserCarte(resolutionData.carteAttaquante)
      : isDefensePhase && gameState?.carteAttaquante
      ? normaliserCarte(gameState.carteAttaquante)
      : null;

  const fieldDefense =
    isResolutionPhase && resolutionData
      ? normaliserCarte(resolutionData.carteDefenseure)
      : null;

  const attackerAtk =
    isDefending && gameState?.carteAttaquante
      ? normaliserCarte(gameState.carteAttaquante).attack
      : null;

  let infoMessage = "";
  if (!isResolutionPhase && !isDefending) {
    if (isMyTurn && isAttackPhase) {
      infoMessage = "C'est ton tour, choisis une carte pour attaquer";
    } else if (isMyTurn && isDefensePhase) {
      infoMessage = "En attente de la défense adverse...";
    }
  }

  return {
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
    selectedPlayerCard,
    handleChooseCard,
    handleBlock,
    handleEncaisser,
  };
=======
import { useEffect, useState, useRef } from "react";
import { doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";

function piocherCartes(deck, count) {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  return {
    piochees: shuffled.slice(0, count),
    reste: shuffled.slice(count),
  };
}

export function normaliserCarte(card) {
  if (!card) return null;
  return {
    ...card,
    attack: card.attack ?? card.atk,
    defense: card.defense ?? card.def,
  };
}

export function useGameState({ party, user, partyId }) {
  const [gameState, setGameState] = useState(null);
  const [selectedPlayerCard, setSelectedCard] = useState(null);
  const [compte, setCompte] = useState(6);
  const resolveTimer = useRef(null);

  const isJoueur1 = party?.joueur1?.uid === user?.uid;
  const myKey = isJoueur1 ? "joueur1" : "joueur2";
  const opponentKey = isJoueur1 ? "joueur2" : "joueur1";

  useEffect(() => {
    if (!party || !partyId || party.gameState) return;

    const joueurActif = Math.random() < 0.5 ? "joueur1" : "joueur2";
    const { piochees: terrain1, reste: deck1 } = piocherCartes(party.joueur1.deck, 3);
    const { piochees: terrain2, reste: deck2 } = piocherCartes(party.joueur2.deck, 3);

    updateDoc(doc(db, "parties", partyId), {
      gameState: {
        joueurActif,
        phase: "attaque",
        carteAttaquante: null,
        resolution: null,
        joueur1: { pv: 5, terrain: terrain1, deck: deck1 },
        joueur2: { pv: 5, terrain: terrain2, deck: deck2 },
      },
    });
  }, [party, partyId]);

  useEffect(() => {
    if (!partyId) return;
    const unsub = onSnapshot(doc(db, "parties", partyId), (snap) => {
      if (snap.exists()) setGameState(snap.data().gameState ?? null);
    });
    return unsub;
  }, [partyId]);

  useEffect(() => {
    if (!gameState) return;

    if (gameState.phase === "resolution") {
      setCompte(6);
      if (resolveTimer.current) clearInterval(resolveTimer.current);

      resolveTimer.current = setInterval(() => {
        setCompte((c) => {
          if (c <= 1) {
            clearInterval(resolveTimer.current);
            resolveTimer.current = null;
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } else {
      if (resolveTimer.current) {
        clearInterval(resolveTimer.current);
        resolveTimer.current = null;
      }
      setCompte(6);
    }

    return () => {
      if (resolveTimer.current) {
        clearInterval(resolveTimer.current);
        resolveTimer.current = null;
      }
    };
  }, [gameState?.phase]);

  useEffect(() => {
    if (compte !== 0 || !gameState || gameState.phase !== "resolution") return;
    if (gameState.resolution?.resolvedBy === myKey) {
      updateDoc(doc(db, "parties", partyId), {
        "gameState.phase": "attaque",
        "gameState.resolution": null,
        "gameState.carteAttaquante": null,
      });
    }
  }, [compte]);

  function handleChooseCard(card) {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isAttackPhase = gameState?.phase === "attaque";
    if (!isMyTurn || !isAttackPhase) return;

    setSelectedCard(card);
    updateDoc(doc(db, "parties", partyId), {
      "gameState.carteAttaquante": card,
      "gameState.phase": "defense",
    });
  }

  function handleBlock(card) {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isDefensePhase = gameState?.phase === "defense";
    if (isMyTurn || !isDefensePhase) return;
    resoudreAttaque(card);
  }

  function handleEncaisser() {
    const isMyTurn = gameState?.joueurActif === myKey;
    const isDefensePhase = gameState?.phase === "defense";
    if (isMyTurn || !isDefensePhase) return;
    resoudreAttaque(null);
  }

  async function resoudreAttaque(carteDefenseure) {
    const myState = gameState[myKey];
    const opponentState = gameState[opponentKey];
    const attaquante = normaliserCarte(gameState.carteAttaquante);
    const defCard = carteDefenseure ? normaliserCarte(carteDefenseure) : null;

    let terrainMoi = [...myState.terrain];
    let terrainAdv = [...opponentState.terrain];
    let pvMoi = myState.pv;
    let pvAdv = opponentState.pv;
    let deckMoi = [...myState.deck];
    let deckAdv = [...opponentState.deck];

    let messageResolution = "";

    if (defCard) {
      terrainMoi = terrainMoi.filter((c) => c.id !== defCard.id);
      terrainAdv = terrainAdv.filter((c) => c.id !== attaquante.id);

      if (attaquante.attack > defCard.defense) {
        pvMoi -= 1;
        messageResolution = `${attaquante.name} bat ${defCard.name}  - 1 PV`;
      } else {
        messageResolution = `${defCard.name} resiste a ${attaquante.name}  Aucun PV perdu`;
      }
    } else {
      pvMoi -= 1;
      messageResolution = `Attaque directe de ${attaquante.name} — -1 PV`;
    }

    while (terrainMoi.length < 3 && deckMoi.length > 0) {
      const idx = Math.floor(Math.random() * deckMoi.length);
      terrainMoi.push(deckMoi[idx]);
      deckMoi.splice(idx, 1);
    }
    while (terrainAdv.length < 3 && deckAdv.length > 0) {
      const idx = Math.floor(Math.random() * deckAdv.length);
      terrainAdv.push(deckAdv[idx]);
      deckAdv.splice(idx, 1);
    }
    const plusDeCartesMoi = terrainMoi.length === 0 && deckMoi.length === 0;
    const plusDeCartesAdv = terrainAdv.length === 0 && deckAdv.length === 0;

    let status = "in_game";
    let resultat = null;

    if (pvMoi <= 0 && pvAdv <= 0) {
      status = "terminee";
      resultat = { gagnant: "nul", raison: "double_ko" };
    } else if (pvMoi <= 0) {
      status = "terminee";
      resultat = { gagnant: opponentKey, raison: "pv" };
    } else if (pvAdv <= 0) {
      status = "terminee";
      resultat = { gagnant: myKey, raison: "pv" };
    } else if (plusDeCartesMoi && plusDeCartesAdv) {
      status = "terminee";
      resultat = { gagnant: "nul", raison: "plus_de_cartes" };
    } else if (plusDeCartesAdv) {
      status = "terminee";
      resultat = { gagnant: myKey, raison: "plus_de_cartes" };
    } else if (plusDeCartesMoi) {
      status = "terminee";
      resultat = { gagnant: opponentKey, raison: "plus_de_cartes" };
    }

    const prochainJoueur = gameState.joueurActif === "joueur1" ? "joueur2" : "joueur1";

    setSelectedCard(null);

    await updateDoc(doc(db, "parties", partyId), {
      status,
      resultat: resultat ?? null,
      "gameState.status": status,
      "gameState.resultat": resultat ?? null,
      "gameState.phase": "resolution",
      "gameState.joueurActif": prochainJoueur,
      "gameState.resolution": {
        carteAttaquante: attaquante,
        carteDefenseure: defCard,
        message: messageResolution,
        resolvedBy: myKey,
      },
      [`gameState.${myKey}.pv`]: pvMoi,
      [`gameState.${myKey}.terrain`]: terrainMoi,
      [`gameState.${myKey}.deck`]: deckMoi,
      [`gameState.${opponentKey}.pv`]: pvAdv,
      [`gameState.${opponentKey}.terrain`]: terrainAdv,
      [`gameState.${opponentKey}.deck`]: deckAdv,
    });
  }

  const isMyTurn = gameState?.joueurActif === myKey;
  const phase = gameState?.phase;
  const isAttackPhase = phase === "attaque";
  const isDefensePhase = phase === "defense";
  const isResolutionPhase = phase === "resolution";
  const isDefending = !isMyTurn && isDefensePhase;

  const myState = gameState?.[myKey];
  const opponentState = gameState?.[opponentKey];

  const monTerrain = myState?.terrain?.map(normaliserCarte) ?? [];
  const terrainAdversaire = opponentState?.terrain?.map(normaliserCarte) ?? [];

  const resolutionData = gameState?.resolution ?? null;

  const fieldAttack =
    isResolutionPhase && resolutionData
      ? normaliserCarte(resolutionData.carteAttaquante)
      : isDefensePhase && gameState?.carteAttaquante
      ? normaliserCarte(gameState.carteAttaquante)
      : null;

  const fieldDefense =
    isResolutionPhase && resolutionData
      ? normaliserCarte(resolutionData.carteDefenseure)
      : null;

  const attackerAtk =
    isDefending && gameState?.carteAttaquante
      ? normaliserCarte(gameState.carteAttaquante).attack
      : null;

  let infoMessage = "";
  if (!isResolutionPhase && !isDefending) {
    if (isMyTurn && isAttackPhase) {
      infoMessage = "C'est ton tour, choisis une carte pour attaquer";
    } else if (isMyTurn && isDefensePhase) {
      infoMessage = "En attente de la defense adverse...";
    }
  }

  return {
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
    selectedPlayerCard,
    handleChooseCard,
    handleBlock,
    handleEncaisser,
  };
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}