// Firebase Configuration (with .env Variables)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// UI Elements
const clockInBtn = document.getElementById("clockInBtn");
const clockOutBtn = document.getElementById("clockOutBtn");
const clockInTimeEl = document.getElementById("clockInTime");
const clockOutTimeEl = document.getElementById("clockOutTime");
const totalHoursEl = document.getElementById("totalHours");

let activeEntryId = null;

// Utility: format date/time
function formatDateTime(date) {
  return date.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

// Function - Currently Clocked In Check
async function loadActiveEntry() {
  const snapshot = await db
    .collection("clockEntries")
    .where("clockOutTime", "==", null)
    .limit(1)
    .get();

  if (!snapshot.empty) {
    const doc = snapshot.docs[0];
    const data = doc.data();

    activeEntryId = doc.id;

    const clockInTime = data.clockInTime.toDate();
    clockInTimeEl.textContent = formatDateTime(clockInTime);

    clockOutTimeEl.textContent = "--";
    totalHoursEl.textContent = "--";

    clockInBtn.disabled = true;
    clockOutBtn.disabled = false;
  } else {
    clockInBtn.disabled = false;
    clockOutBtn.disabled = true;
  }
}

// Utility: YYYY-MM-DD
function getDateKey(date) {
  return date.toISOString().split("T")[0];
}

// Clock In
clockInBtn.addEventListener("click", async () => {
  const now = new Date();

  const docRef = await db.collection("clockEntries").add({
    clockInTime: now,
    clockOutTime: null,
    startDate: getDateKey(now),
    hoursWorked: null,
  });

  activeEntryId = docRef.id;

  clockInTimeEl.textContent = formatDateTime(now);
  clockOutTimeEl.textContent = "--";
  totalHoursEl.textContent = "--";

  clockInBtn.disabled = true;
  clockOutBtn.disabled = false;
});

// Clock Out
clockOutBtn.addEventListener("click", async () => {
  if (!activeEntryId) return;

  const now = new Date();

  const docRef = db.collection("clockEntries").doc(activeEntryId);
  const docSnap = await docRef.get();

  const clockInTime = docSnap.data().clockInTime.toDate();
  const diffMs = now - clockInTime;
  const hoursWorked = (diffMs / (1000 * 60 * 60)).toFixed(2);

  await docRef.update({
    clockOutTime: now,
    hoursWorked: Number(hoursWorked),
  });

  clockOutTimeEl.textContent = formatDateTime(now);
  totalHoursEl.textContent = hoursWorked;

  clockInBtn.disabled = false;
  clockOutBtn.disabled = true;

  activeEntryId = null;
});

// Check Currently Clocked In - When Page Loads
loadActiveEntry();
