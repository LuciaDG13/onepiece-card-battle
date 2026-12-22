<<<<<<< HEAD
import { app } from "../config/firebase";
import { getDatabase, ref } from "firebase/database";

export function getFirebaseRef(path) {
    const db = getDatabase(app);
    return ref(db, path);
}
=======
import { app } from "../config/firebase";
import { getDatabase, ref } from "firebase/database";

export function getFirebaseRef(path) {
    const db = getDatabase(app);
    return ref(db, path);
}
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
