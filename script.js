// FIREBASE IMPORTS (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// YOUR FIREBASE CONFIG ✅
const firebaseConfig = {
  apiKey: "AIzaSyAgM-RTeAtWcoJu8TWWet2Cs2-hRurqj68",
  authDomain: "partner-journal.firebaseapp.com",
  projectId: "partner-journal",
  storageBucket: "partner-journal.firebasestorage.app",
  messagingSenderId: "251348513810",
  appId: "1:251348513810:web:65afab1deaf6ecbb5fd4cb"
};

// INIT FIREBASE
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let currentUser = "";

// LOGIN
window.login = function () {
    const username = document.getElementById("username").value.trim();

    if (username === "James" || username === "Ancilar") {
        currentUser = username;

        document.getElementById("loginBox").style.display = "none";
        document.getElementById("appBox").style.display = "block";
        document.getElementById("user").innerText = currentUser;

        loadMessages();
    } else {
        alert("Access Denied");
    }
};

// SEND MESSAGE
window.saveEntry = async function () {
    const text = document.getElementById("entry").value.trim();
    if (!text) return;

    await addDoc(collection(db, "messages"), {
        user: currentUser,
        text: text,
        time: new Date()
    });

    document.getElementById("entry").value = "";
};

// REAL-TIME LISTENER
function loadMessages() {
    const q = query(collection(db, "messages"), orderBy("time"));

    onSnapshot(q, (snapshot) => {
        const entriesDiv = document.getElementById("entries");
        entriesDiv.innerHTML = "";

        snapshot.forEach(doc => {
            const data = doc.data();

            const div = document.createElement("div");
            div.classList.add("message");
            div.classList.add(data.user === currentUser ? "me" : "other");

            const time = data.time?.toDate().toLocaleTimeString() || "";

            div.innerHTML = `
                <strong>${data.user}</strong><br>
                ${data.text}
                <div class="time">${time}</div>
            `;

            entriesDiv.appendChild(div);
        });
    });
}