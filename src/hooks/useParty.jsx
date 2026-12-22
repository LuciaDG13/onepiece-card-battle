<<<<<<< HEAD
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  query,
  where
} from "firebase/firestore";
import { db } from "../config/firebase";

export function useParty(user) {
  const [partyId, setPartyId] = useState(null);
  const [party, setParty] = useState(null);
  const [openParties, setOpenParties] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!partyId) return;
    const unsub = onSnapshot(doc(db, "parties", partyId), (snap) => {
      if (snap.exists()) {
        setParty(snap.data());
        if (
          snap.data().joueur1?.deckValidated &&
          snap.data().joueur2?.deckValidated &&
          snap.data().status === "ready"
          ) {
          updateDoc(doc(db, "parties", partyId), { status: "in_game" });
        }
      } else {
        setPartyId(null);
        setParty(null);
      }
    });

    return unsub;
  }, [partyId]);

  useEffect(() => {
    const q = query(collection(db, "parties"), where("status", "==", "waiting"));

    const unsub = onSnapshot(q, (snapshot) => {
      const parties = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((p) => p.joueur1.uid !== user?.uid);

      setOpenParties(parties);
    });

    return unsub;
  }, [user]);

  const createParty = async () => {
    if (!user) return;

    const docRef = await addDoc(collection(db, "parties"), {
      joueur1: { uid: user.uid, displayName: user.displayName, photoURL: user.photoURL },
      joueur2: null,
      status: "waiting",
      createdAt: serverTimestamp()
    });

    setPartyId(docRef.id);
  };

  const joinParty = async (id) => {
    setError(null);

    const partyRef = doc(db, "parties", id);
    const snap = await getDoc(partyRef);

    if (!snap.exists()) {
      setError("Partie introuvable.");
      return;
    }

    if (snap.data().joueur2 !== null) {
      setError("La partie est déjà pleine.");
      return;
    }

    await updateDoc(partyRef, {
      joueur2: { uid: user.uid, displayName: user.displayName, photoURL: user.photoURL },
      status: "ready"
    });

    setPartyId(id);
  };

  const leaveParty = async () => {
    if (!partyId) return;

    await deleteDoc(doc(db, "parties", partyId));
    setPartyId(null);
    setParty(null);
  };

  const validateDeck = async (deck) => {
    if (!partyId || !user) return;

    const partyRef = doc(db, "parties", partyId);
    const snap = await getDoc(partyRef);

    const playerKey = snap.data().joueur1.uid === user.uid? "joueur1" : "joueur2";
    await updateDoc(partyRef, {
      [`${playerKey}.deck`]: deck,
      [`${playerKey}.deckValidated`]: true
    });
  };

  return {
    partyId,
    party,
    openParties,
    error,
    leaveParty,
    createParty,
    joinParty,
    validateDeck
  };
=======
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  query,
  where
} from "firebase/firestore";
import { db } from "../config/firebase";

export function useParty(user) {
  const [partyId, setPartyId] = useState(null);
  const [party, setParty] = useState(null);
  const [openParties, setOpenParties] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!partyId) return;
    const unsub = onSnapshot(doc(db, "parties", partyId), (snap) => {
      if (snap.exists()) {
        setParty(snap.data());
        if (
          snap.data().joueur1?.deckValidated &&
          snap.data().joueur2?.deckValidated &&
          snap.data().status === "ready"
          ) {
          updateDoc(doc(db, "parties", partyId), { status: "in_game" });
        }
      } else {
        setPartyId(null);
        setParty(null);
      }
    });

    return unsub;
  }, [partyId]);

  useEffect(() => {
    const q = query(collection(db, "parties"), where("status", "==", "waiting"));

    const unsub = onSnapshot(q, (snapshot) => {
      const parties = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((p) => p.joueur1.uid !== user?.uid);

      setOpenParties(parties);
    });

    return unsub;
  }, [user]);

  const createParty = async () => {
    if (!user) return;

    const docRef = await addDoc(collection(db, "parties"), {
      joueur1: { uid: user.uid, displayName: user.displayName, photoURL: user.photoURL },
      joueur2: null,
      status: "waiting",
      createdAt: serverTimestamp()
    });

    setPartyId(docRef.id);
  };

  const joinParty = async (id) => {
    setError(null);

    const partyRef = doc(db, "parties", id);
    const snap = await getDoc(partyRef);

    if (!snap.exists()) {
      setError("Partie introuvable.");
      return;
    }

    if (snap.data().joueur2 !== null) {
      setError("La partie est déjà pleine.");
      return;
    }

    await updateDoc(partyRef, {
      joueur2: { uid: user.uid, displayName: user.displayName, photoURL: user.photoURL },
      status: "ready"
    });

    setPartyId(id);
  };

  const leaveParty = async () => {
    if (!partyId) return;

    await deleteDoc(doc(db, "parties", partyId));
    setPartyId(null);
    setParty(null);
  };

  const validateDeck = async (deck) => {
    if (!partyId || !user) return;

    const partyRef = doc(db, "parties", partyId);
    const snap = await getDoc(partyRef);

    const playerKey = snap.data().joueur1.uid === user.uid? "joueur1" : "joueur2";
    await updateDoc(partyRef, {
      [`${playerKey}.deck`]: deck,
      [`${playerKey}.deckValidated`]: true
    });
  };

  return {
    partyId,
    party,
    openParties,
    error,
    leaveParty,
    createParty,
    joinParty,
    validateDeck
  };
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}