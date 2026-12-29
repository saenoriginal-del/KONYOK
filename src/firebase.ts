import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCPeN3uLP6NPhYMvNRPGokZpzJrv2d0m-g",
  authDomain: "konyok-ce7c1.firebaseapp.com",
  databaseURL: "https://konyok-ce7c1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "konyok-ce7c1",
  storageBucket: "konyok-ce7c1.firebasestorage.app",
  messagingSenderId: "730087968961",
  appId: "1:730087968961:web:1a405ee8bc21d2b24bc440",
  measurementId: "G-BQBL1QTC99"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

if (typeof window !== "undefined") {
  isSupported().then((ok) => {
    if (ok) getAnalytics(app);
  });
}
