import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import firebaseConfigJson from "../../firebase-applet-config.json";

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(
  app,
  firebaseConfigJson.firestoreDatabaseId && firebaseConfigJson.firestoreDatabaseId !== "(default)"
    ? firebaseConfigJson.firestoreDatabaseId
    : undefined
);

export interface QuotePayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  employeeCount: string;
  actionDurationAndPeriods?: string;
  serviceInterest: string;
  selectedComplementaryActions?: string[];
  message?: string;
  targetEmail: string;
  status: string;
  createdAt: string;
  timestamp?: any;
}

export async function saveQuoteToFirestore(quote: QuotePayload) {
  try {
    const quotesRef = collection(db, "quotes");
    const docRef = await addDoc(quotesRef, {
      ...quote,
      timestamp: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Erro ao salvar orçamento no Firestore:", error);
    throw error;
  }
}
