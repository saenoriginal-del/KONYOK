import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "konyok-ce7c1.firebaseapp.com",
  databaseURL: "https://konyok-ce7c1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "konyok-ce7c1",
  storageBucket: "konyok-ce7c1.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
