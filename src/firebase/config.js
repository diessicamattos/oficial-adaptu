import { initializeApp } from "firebase/app";
// use initializeFirestore em vez de getFirestore
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAV95_5xyyqcbJNdhWWIFqI-GqeQe1Wb3s",
  authDomain: "adaptu-c8d89.firebaseapp.com",
  projectId: "adaptu-c8d89",
  // 🔎 OBS: bucket padrão costuma ser "<projectId>.appspot.com".
  // Se estiver usando Storage, confira no Console: provavelmente será "adaptu-c8d89.appspot.com".
  storageBucket: "adaptu-c8d89.firebasestorage.app",
  messagingSenderId: "255202484123",
  appId: "1:255202484123:web:c56e93b1465dc0d60d0b3e"
};

const app = initializeApp(firebaseConfig);

// 🔧 Corrige problemas de transporte (400) em dev / redes restritas
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
  ignoreUndefinedProperties: true,
});



export const auth = getAuth(app);
