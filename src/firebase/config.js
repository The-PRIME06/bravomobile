import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// O'zingizning Firebase loyihangiz konfiguratsiyasini shu yerga qo'ying:
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "bravo-mobile.firebaseapp.com",
  projectId: "bravo-mobile",
  storageBucket: "bravo-mobile.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
