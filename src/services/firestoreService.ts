import { db } from './firebaseConfig';
import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const COLLECTION = 'usuarios';

export const addUser = async (user: any) => {
  const ref = await addDoc(collection(db, COLLECTION), user);
  return ref.id;
};

export const getUsers = async () => {
  const snapshot = await getDocs(collection(db, COLLECTION));
  return snapshot.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
};

export const updateUser = async (id: string, newData: any) => {
  const ref = doc(db, COLLECTION, id);
  await updateDoc(ref, newData);
};

export const deleteUser = async (id: string) => {
  const ref = doc(db, COLLECTION, id);
  await deleteDoc(ref);
};
