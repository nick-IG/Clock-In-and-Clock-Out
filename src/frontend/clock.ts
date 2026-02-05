import { getDB } from "./firebase.js";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs,
  doc,
  updateDoc, //@ts-ignore
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { COLLECTION_NAME } from "./config.js";

export interface ClockLog {
  id?: string;
  clockIn: string;
  clockOut: string | null;
}

// Check Last Clock Out
export async function getLastClock(): Promise<ClockLog | null> {
  const db = getDB();
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("clockIn", "desc"),
    limit(1),
  );
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  const docSnap = snapshot.docs[0];
  return {
    id: docSnap.id,
    ...(docSnap.data() as Omit<ClockLog, "id">),
  };
}

// Clock In
export async function clockIn(): Promise<void> {
  const db = getDB();
  const last = await getLastClock();

  if (last && !last.clockOut) {
    // Check if Already Clocked In
    throw new Error("Already Clocked In");
  }

  await addDoc(collection(db, COLLECTION_NAME), {
    clockIn: new Date().toISOString(),
    clockOut: null,
  });
  alert("Clocked IN");
}

// Clock Out
export async function clockOut(): Promise<void> {
  const db = getDB();
  const last = await getLastClock();

  if (!last || last.clockOut || !last.id) {
    throw new Error("Not Clocked In");
  }

  const lastDocRef = doc(db, COLLECTION_NAME, last.id);
  let clockOutTime = new Date();

  await updateDoc(lastDocRef, {
    clockOut: clockOutTime.toISOString(),
  });

  alert("Clocked OUT");
}

export async function getRecentEntry(): Promise<ClockLog | null> {
  const db = getDB();
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("clockIn", "desc"),
    limit(2),
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const last = snapshot.docs[0].data() as ClockLog;
  if (!last.clockOut && snapshot.size > 1) {
    const prevEntry = snapshot.docs[1].data() as ClockLog; // Getting Previous Record if Currently Not Clocked Out
    return prevEntry;
  }
  if (!last.clockOut) {
    // If Currently Not Clocked Out and No Previous Entry is present
    return { ...last, clockOut: null };
  }
  return last;
}
