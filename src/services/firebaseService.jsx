import { app } from "../config/firebase";
import { getDatabase, ref } from "firebase/database";

export function getFirebaseRef(path) {
    const db = getDatabase(app);
    return ref(db, path);
}
