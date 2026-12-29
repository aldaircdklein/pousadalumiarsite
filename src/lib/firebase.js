import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

/**
 * Configuração pública do app web do Firebase (pousadalumiar-base).
 * Estes valores são públicos por natureza (o SDK web roda no cliente).
 * O acesso ao Firestore é controlado pelas regras de segurança do projeto.
 */
const firebaseConfig = {
  apiKey: 'AIzaSyC-DckMsx2guzT51WbBH6wQWTNXFCzFJD0',
  authDomain: 'pousadalumiar-base.firebaseapp.com',
  projectId: 'pousadalumiar-base',
  storageBucket: 'pousadalumiar-base.firebasestorage.app',
  messagingSenderId: '865991058991',
  appId: '1:865991058991:web:d2199a74ea0c7ea31a48da'
}

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

/** Instância singleton do Cloud Firestore. */
export const db = getFirestore(app)

export default app
