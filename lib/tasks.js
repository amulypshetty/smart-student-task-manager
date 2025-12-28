import { db, auth } from "./firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp
} from "firebase/firestore";

// Add task
export const addTask = async (title, deadline) => {
  const user = auth.currentUser;
  if (!user) return;

  await addDoc(collection(db, "tasks"), {
    userId: user.uid,
    title,
    deadline,
    createdAt: serverTimestamp()
  });
};

// Get tasks for logged-in user
export const getUserTasks = async () => {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(
    collection(db, "tasks"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};
