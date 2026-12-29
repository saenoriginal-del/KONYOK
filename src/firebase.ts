
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "ใส่_API_KEY_ของคุณ",
  authDomain: "konyok-ce7c1.firebaseapp.com",
  databaseURL: "https://konyok-ce7c1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "konyok-ce7c1",
  storageBucket: "konyok-ce7c1.appspot.com",
  messagingSenderId: "ใส่_SENDER_ID",
  appId: "ใส่_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
