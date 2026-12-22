<<<<<<< HEAD
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCoQmkgw0kLh_95HwSCVazHkBqlF3Nt1Uc",
  authDomain: "projet2026-dufond-pepin.firebaseapp.com",
  databaseURL: "https://projet2026-dufond-pepin-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "projet2026-dufond-pepin",
  storageBucket: "projet2026-dufond-pepin.firebasestorage.app",
  messagingSenderId: "964090091032",
  appId: "1:964090091032:web:f9ea7802401899921b156d"
};

export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const provider = new GoogleAuthProvider();

=======
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCoQmkgw0kLh_95HwSCVazHkBqlF3Nt1Uc",
  authDomain: "projet2026-dufond-pepin.firebaseapp.com",
  databaseURL: "https://projet2026-dufond-pepin-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "projet2026-dufond-pepin",
  storageBucket: "projet2026-dufond-pepin.firebasestorage.app",
  messagingSenderId: "964090091032",
  appId: "1:964090091032:web:f9ea7802401899921b156d"
};

export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const provider = new GoogleAuthProvider();

>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
export default db;