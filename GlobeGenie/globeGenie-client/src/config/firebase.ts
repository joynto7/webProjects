import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyC9JmeCemIcF3zOcslH6et3XzwqGxEv2-o",
  authDomain: "ai-travel-fb5e4.firebaseapp.com",
  projectId: "ai-travel-fb5e4",
  storageBucket: "ai-travel-fb5e4.firebasestorage.app",
  messagingSenderId: "489773179410",
  appId: "1:489773179410:web:609100f2664b4015c12ecb",
  measurementId: "G-Z5DM7JXBQZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
