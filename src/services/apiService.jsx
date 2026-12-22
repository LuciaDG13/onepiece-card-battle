<<<<<<< HEAD
import { getDatabase, ref, get, set } from "firebase/database";
import { app } from "../config/firebase";

const db = getDatabase(app);

async function getOrCreateCardStats(cardId) {
  const cardRef = ref(db, `cards/${cardId}`);
  const snapshot = await get(cardRef);

  if (snapshot.exists()) {
    return snapshot.val();
  }

  const stats = {
    atk: Math.floor(Math.random() * 10) + 1,
    def: Math.floor(Math.random() * 10) + 1,
  };
  await set(cardRef, stats);
  return stats;
}


export const fetchCardsFromAPI = async (count = 10) => {
  try {
    const response = await fetch("https://optcgapi.com/api/sets/OP-01/");
    if (!response.ok) throw new Error("Erreur API");
    const data = await response.json();

    const characters = data
      .filter((card) => card.card_type === "Character")
      .reduce((acc, card) => {
        if (!acc.find((c) => c.card_set_id === card.card_set_id)) acc.push(card);
        return acc;
      }, [])
      .sort(() => Math.random() - 0.5)
      .slice(0, count);

    const cardsWithStats = await Promise.all(
      characters.map(async (card) => {
        const stats = await getOrCreateCardStats(card.card_set_id);
        return {
          id: card.card_set_id,
          name: card.card_name,
          image: card.card_image,
          attack: stats.atk,
          defense: stats.def,
        };
      })
    );

    return cardsWithStats;
  } catch (err) {
    console.error(err);
    return [];
  }
=======
import { getDatabase, ref, get, set } from "firebase/database";
import { app } from "../config/firebase";

const db = getDatabase(app);

async function getOrCreateCardStats(cardId) {
  const cardRef = ref(db, `cards/${cardId}`);
  const snapshot = await get(cardRef);

  if (snapshot.exists()) {
    return snapshot.val();
  }

  const stats = {
    atk: Math.floor(Math.random() * 10) + 1,
    def: Math.floor(Math.random() * 10) + 1,
  };
  await set(cardRef, stats);
  return stats;
}


export const fetchCardsFromAPI = async (count = 10) => {
  try {
    const response = await fetch("https://optcgapi.com/api/sets/OP-01/");
    if (!response.ok) throw new Error("Erreur API");
    const data = await response.json();

    const characters = data
      .filter((card) => card.card_type === "Character")
      .reduce((acc, card) => {
        if (!acc.find((c) => c.card_set_id === card.card_set_id)) acc.push(card);
        return acc;
      }, [])
      .sort(() => Math.random() - 0.5)
      .slice(0, count);

    const cardsWithStats = await Promise.all(
      characters.map(async (card) => {
        const stats = await getOrCreateCardStats(card.card_set_id);
        return {
          id: card.card_set_id,
          name: card.card_name,
          image: card.card_image,
          attack: stats.atk,
          defense: stats.def,
        };
      })
    );

    return cardsWithStats;
  } catch (err) {
    console.error(err);
    return [];
  }
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
};