import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8dem-YVA7LDUHv7ws0jfz2uBJcmcxRWI",
  authDomain: "smart-task-manager-11aaf.firebaseapp.com",
  projectId: "smart-task-manager-11aaf",
  storageBucket: "smart-task-manager-11aaf.firebasestorage.app",
  messagingSenderId: "37841643552",
  appId: "1:37841643552:web:b0045c4749e89ecfd4f445"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
