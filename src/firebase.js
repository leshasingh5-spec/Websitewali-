// Firebase (Firestore) connection for the WebsiteWali website.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB-iTkRmhZcoaKGSLFE8qtlGazFa5XyYKs',
  authDomain: 'website-orders-b7712.firebaseapp.com',
  projectId: 'website-orders-b7712',
  storageBucket: 'website-orders-b7712.firebasestorage.app',
  messagingSenderId: '16228255862',
  appId: '1:16228255862:web:b836b81e0be7dcb99bb757',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
