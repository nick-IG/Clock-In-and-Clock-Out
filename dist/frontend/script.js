import { initFirebase } from "./firebase.js";
import { clockIn, clockOut, getLastClock, getRecentEntry } from "./clock.js";
async function updateRecentEntryUI() {
    const recentInE = document.getElementById("recentIn");
    const recentOutE = document.getElementById("recentOut");
    const numHoursE = document.getElementById("numHours");
    const recentEntry = await getRecentEntry();
    if (!recentEntry) {
        recentInE.innerHTML = "<b>In:</b> --";
        recentOutE.innerHTML = "<b>Out:</b> --";
        numHoursE.innerHTML = "<b>Hours:</b> --";
        return;
    }
    recentInE.innerHTML = "<b>In:</b> " + formatDateTime(recentEntry.clockIn);
    recentOutE.innerHTML = "<b>Out:</b> " + formatDateTime(recentEntry.clockOut);
    numHoursE.innerHTML =
        "<b>Hours:</b> " +
            calculateHours(recentEntry.clockOut, recentEntry.clockIn);
}
function updateUI(isClockedIn) {
    const status = document.getElementById("status");
    const clockInBtn = document.getElementById("clockInBtn");
    const clockOutBtn = document.getElementById("clockOutBtn");
    if (!status || !clockInBtn || !clockOutBtn)
        return;
    if (isClockedIn) {
        status.innerHTML = "<b>Status:</b> <span id='greenCtxt'>Clocked IN</span>";
        clockInBtn.disabled = true;
        clockOutBtn.disabled = false;
    }
    else {
        status.innerHTML = "<b>Status:</b> <span id='redCtxt'>Clocked Out</span>";
        clockInBtn.disabled = false;
        clockOutBtn.disabled = true;
    }
}
async function syncUIWithDB() {
    const last = await getLastClock();
    if (!last || last.clockOut) {
        updateUI(false);
    }
    else {
        updateUI(true);
    }
}
function formatDateTime(dateStr) {
    if (!dateStr)
        return "--";
    const date = new Date(dateStr);
    const options = {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    };
    return date.toLocaleString("en-US", options).replace(",", "");
}
function calculateHours(outDT, inDT) {
    if (!outDT || !inDT)
        return " --";
    const outTime = new Date(outDT);
    const inTime = new Date(inDT);
    const numHours = (outTime.getTime() - inTime.getTime()) / (1000 * 60 * 60);
    return numHours.toFixed(2);
}
document.addEventListener("DOMContentLoaded", async () => {
    initFirebase();
    console.log("DOM Loaded");
    const clockInBtn = document.getElementById("clockInBtn");
    const clockOutBtn = document.getElementById("clockOutBtn");
    if (!clockInBtn || !clockOutBtn) {
        console.log("Buttons NOT Found"); // Technically Not Needed but Added for Extra Info
    }
    clockInBtn.addEventListener("click", async () => {
        try {
            await clockIn();
            updateUI(true);
            await updateRecentEntryUI();
        }
        catch (err) {
            alert("Error: " + err.message);
        }
        //alert("Clocked In");
    });
    clockOutBtn.addEventListener("click", async () => {
        try {
            await clockOut();
            updateUI(false);
            await updateRecentEntryUI();
        }
        catch (err) {
            alert("Error: " + err.message);
        }
        //alert("Clocked Out");
    });
    await syncUIWithDB();
    console.log("Sync Successful");
    await updateRecentEntryUI();
    console.log("Entry Updated");
    const result = await updateRecentEntryUI();
    console.log("Entry: " + result);
});
